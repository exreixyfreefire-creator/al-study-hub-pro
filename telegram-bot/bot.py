import logging
import os
import tempfile

from dotenv import load_dotenv
from telegram import Update
from telegram.ext import ApplicationBuilder, ContextTypes, MessageHandler, filters

from config import BotConfig
from firebase_sync import CloudSyncClient
from ocr_service import extract_text_from_pdf, summarize_ocr_text
from pairing_engine import CrossChannelPairingEngine

load_dotenv()
logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(message)s")
logger = logging.getLogger("al-telegram-bot")

config = BotConfig()
engine = CrossChannelPairingEngine(config=config)
sync_client = CloudSyncClient(config=config)


async def handle_channel_or_group_message(update: Update, context: ContextTypes.DEFAULT_TYPE):
    message = update.effective_message
    chat = update.effective_chat
    if not message or not chat:
        return

    if not config.is_allowed_chat(chat.id):
        return  # Ignore all chats outside our 10-15 curated channels/groups

    text = message.text or message.caption or ""
    pdf_url = None
    pdf_filename = None
    ocr_summary = ""

    # If a PDF document was uploaded directly to the Telegram channel
    if message.document and (message.document.mime_type == "application/pdf" or (message.document.file_name or "").endswith(".pdf")):
        pdf_filename = message.document.file_name or f"lesson_{message.message_id}.pdf"
        tg_file = await context.bot.get_file(message.document.file_id)
        pdf_url = tg_file.file_path

        with tempfile.TemporaryDirectory() as tmpdir:
            local_pdf = os.path.join(tmpdir, pdf_filename)
            await tg_file.download_to_drive(local_pdf)
            raw_ocr = extract_text_from_pdf(local_pdf)
            ocr_summary = summarize_ocr_text(raw_ocr, fallback_title=pdf_filename)

    paired = engine.ingest_message(
        chat_id=chat.id,
        message_id=message.message_id,
        text=text,
        pdf_url_override=pdf_url,
        pdf_filename=pdf_filename,
        ocr_summary=ocr_summary,
    )

    if paired:
        logger.info("Paired lesson: %s -> %s", paired.title, paired.pdfTitle)
        sync_client.push_paired_lesson(paired)


def main():
    if not config.bot_token:
        raise RuntimeError("Set TELEGRAM_BOT_TOKEN in environment before starting the bot.")
    app = ApplicationBuilder().token(config.bot_token).build()
    app.add_handler(MessageHandler(filters.ALL, handle_channel_or_group_message))
    logger.info("A/L Study Hub Telegram Automation Bot running (%d target chats)...", len(config.target_chat_ids))
    app.run_polling()


if __name__ == "__main__":
    main()

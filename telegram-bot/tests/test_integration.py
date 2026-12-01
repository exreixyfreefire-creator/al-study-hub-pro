import sys
import os

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from config import BotConfig
from ocr_service import summarize_ocr_text
from pairing_engine import CrossChannelPairingEngine


def test_only_whitelisted_channels_are_processed():
    cfg = BotConfig()
    engine = CrossChannelPairingEngine(cfg)

    # Unlisted spam group should be ignored
    res = engine.ingest_message(
        chat_id=-1009999999999,
        message_id=1,
        text="2026 Dr. Amila Dasanayake Organic Day 01 https://youtu.be/dQw4w9WgXcQ",
    )
    assert res is None
    assert len(engine.pending_videos) == 0


def test_cross_channel_youtube_and_pdf_pairing():
    cfg = BotConfig()
    engine = CrossChannelPairingEngine(cfg)

    # Video posted in 2026 Chemistry Video channel
    res1 = engine.ingest_message(
        chat_id=-1001000000001,
        message_id=101,
        text="2026 Dr. Amila Dasanayake Organic Chemistry Day 04 https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    )
    assert res1 is None
    assert len(engine.pending_videos) == 1

    # Related PDF posted in separate 2026 Chemistry PDF channel
    res2 = engine.ingest_message(
        chat_id=-1001000000002,
        message_id=205,
        text="2026 Amila Dasanayake Organic Chemistry Day 04 Tute https://cdn.example.com/2026_Amila_Organic_Day04.pdf",
        ocr_summary=summarize_ocr_text("Alkanes to Alcohols conversion table"),
    )
    assert res2 is not None
    assert res2.batch == "2026"
    assert res2.teacherName == "Dr. Amila Dasanayake"
    assert res2.subject == "chemistry"
    assert res2.youtubeId == "dQw4w9WgXcQ"
    assert res2.pdfUrl.endswith("2026_Amila_Organic_Day04.pdf")
    assert "Alkanes" in res2.ocrSummary


def test_2027_maths_ruwan_darshana_pairing():
    cfg = BotConfig()
    engine = CrossChannelPairingEngine(cfg)

    # PDF arrives first in Maths PDF channel
    r1 = engine.ingest_message(
        chat_id=-1001000000012,
        message_id=301,
        text="2027 Ruwan Darshana Trigonometry Lesson 02 https://cdn.example.com/2027_Ruwan_Trig_Lesson02.pdf",
    )
    assert r1 is None

    # Video arrives later in Maths Video channel
    r2 = engine.ingest_message(
        chat_id=-1001000000011,
        message_id=302,
        text="2027 Ruwan Darshana Trigonometry Lesson 02 https://youtu.be/M7lc1UVf-VE",
    )
    assert r2 is not None
    assert r2.batch == "2027"
    assert r2.teacherName == "Ruwan Darshana"
    assert r2.subject == "maths"
    assert r2.youtubeId == "M7lc1UVf-VE"


if __name__ == "__main__":
    test_only_whitelisted_channels_are_processed()
    test_cross_channel_youtube_and_pdf_pairing()
    test_2027_maths_ruwan_darshana_pairing()
    print("ALL INTEGRATION TESTS PASSED!")

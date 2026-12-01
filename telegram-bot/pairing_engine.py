import re
from dataclasses import dataclass, field
from datetime import datetime, timezone
from difflib import SequenceMatcher
from typing import Dict, List, Optional, Tuple

from config import BotConfig

YOUTUBE_REGEX = re.compile(
    r"(https?://(?:www\.)?(?:youtube\.com/watch\?v=|youtu\.be/|youtube\.com/live/)([A-Za-z0-9_-]{11})[^\s]*)"
)
PDF_URL_REGEX = re.compile(r"(https?://[^\s]+\.pdf(?:\?[^\s]*)?)", re.IGNORECASE)
BATCH_REGEX = re.compile(r"\b(2026|2027)\b")
LESSON_NUM_REGEX = re.compile(r"(?:day|lesson|part|session|tute|unit)\s*0*(\d+)", re.IGNORECASE)


@dataclass
class PendingVideo:
    chat_id: int
    message_id: int
    youtube_url: str
    youtube_id: str
    title: str
    batch: str
    teacher_id: str
    teacher_name: str
    subject: str
    lesson_key: str
    timestamp: str = field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


@dataclass
class PendingPdf:
    chat_id: int
    message_id: int
    pdf_url: str
    pdf_title: str
    batch: str
    teacher_id: str
    teacher_name: str
    subject: str
    lesson_key: str
    ocr_summary: str = ""
    timestamp: str = field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


@dataclass
class PairedLesson:
    id: str
    batch: str
    subject: str
    teacherId: str
    teacherName: str
    title: str
    unit: str
    youtubeUrl: str
    youtubeId: str
    pdfUrl: str
    pdfTitle: str
    dateAdded: str
    telegramPaired: bool = True
    ocrSummary: str = ""


class CrossChannelPairingEngine:
    """
    Matches YouTube lesson links posted in one Telegram channel/group with the corresponding
    PDF note/tute link posted in another Telegram channel/group into a single paired record.
    """

    def __init__(self, config: Optional[BotConfig] = None):
        self.config = config or BotConfig()
        self.pending_videos: List[PendingVideo] = []
        self.pending_pdfs: List[PendingPdf] = []
        self.paired_lessons: List[PairedLesson] = []

    def _detect_metadata(self, text: str) -> Tuple[str, str, str, str, str]:
        lowered = text.lower()
        batch_match = BATCH_REGEX.search(text)
        batch = batch_match.group(1) if batch_match else "2026"

        teacher_id = "t-general"
        teacher_name = "A/L Lecturer"
        subject = "general"

        for kw, info in self.config.teacher_keywords.items():
            if kw in lowered:
                teacher_id = info["id"]
                teacher_name = info["name"]
                subject = info["subject"]
                break

        num_match = LESSON_NUM_REGEX.search(text)
        lesson_key = f"{batch}:{teacher_id}:num{num_match.group(1)}" if num_match else f"{batch}:{teacher_id}"
        return batch, teacher_id, teacher_name, subject, lesson_key

    def _similarity(self, a: str, b: str) -> float:
        return SequenceMatcher(None, a.lower(), b.lower()).ratio()

    def ingest_message(
        self,
        chat_id: int,
        message_id: int,
        text: str,
        pdf_url_override: Optional[str] = None,
        pdf_filename: Optional[str] = None,
        ocr_summary: str = "",
    ) -> Optional[PairedLesson]:
        """
        Filters incoming message against the 10-15 allowed chat IDs, extracts YouTube or PDF links,
        and immediately returns a PairedLesson if a cross-channel match is found.
        """
        if not self.config.is_allowed_chat(chat_id):
            return None

        batch, teacher_id, teacher_name, subject, lesson_key = self._detect_metadata(text)
        yt_match = YOUTUBE_REGEX.search(text)
        pdf_match = PDF_URL_REGEX.search(text)
        pdf_url = pdf_url_override or (pdf_match.group(1) if pdf_match else None)

        # Case 1: Message contains BOTH YouTube + PDF in one post
        if yt_match and pdf_url:
            pair = self._build_pair(
                youtube_url=yt_match.group(1),
                youtube_id=yt_match.group(2),
                title=self._clean_title(text),
                batch=batch,
                teacher_id=teacher_id,
                teacher_name=teacher_name,
                subject=subject,
                pdf_url=pdf_url,
                pdf_title=pdf_filename or pdf_url.split("/")[-1],
                ocr_summary=ocr_summary,
            )
            self.paired_lessons.append(pair)
            return pair

        # Case 2: YouTube link arrived — try matching against pending PDFs from other channels
        if yt_match:
            video = PendingVideo(
                chat_id=chat_id,
                message_id=message_id,
                youtube_url=yt_match.group(1),
                youtube_id=yt_match.group(2),
                title=self._clean_title(text),
                batch=batch,
                teacher_id=teacher_id,
                teacher_name=teacher_name,
                subject=subject,
                lesson_key=lesson_key,
            )
            matched_pdf = self._find_best_pdf_match(video)
            if matched_pdf:
                self.pending_pdfs.remove(matched_pdf)
                pair = self._build_pair(
                    youtube_url=video.youtube_url,
                    youtube_id=video.youtube_id,
                    title=video.title,
                    batch=video.batch,
                    teacher_id=video.teacher_id,
                    teacher_name=video.teacher_name,
                    subject=video.subject,
                    pdf_url=matched_pdf.pdf_url,
                    pdf_title=matched_pdf.pdf_title,
                    ocr_summary=matched_pdf.ocr_summary,
                )
                self.paired_lessons.append(pair)
                return pair
            self.pending_videos.append(video)
            return None

        # Case 3: PDF link/file arrived — try matching against pending YouTube videos
        if pdf_url:
            pdf_item = PendingPdf(
                chat_id=chat_id,
                message_id=message_id,
                pdf_url=pdf_url,
                pdf_title=pdf_filename or pdf_url.split("/")[-1],
                batch=batch,
                teacher_id=teacher_id,
                teacher_name=teacher_name,
                subject=subject,
                lesson_key=lesson_key,
                ocr_summary=ocr_summary,
            )
            matched_vid = self._find_best_video_match(pdf_item)
            if matched_vid:
                self.pending_videos.remove(matched_vid)
                pair = self._build_pair(
                    youtube_url=matched_vid.youtube_url,
                    youtube_id=matched_vid.youtube_id,
                    title=matched_vid.title,
                    batch=matched_vid.batch,
                    teacher_id=matched_vid.teacher_id,
                    teacher_name=matched_vid.teacher_name,
                    subject=matched_vid.subject,
                    pdf_url=pdf_item.pdf_url,
                    pdf_title=pdf_item.pdf_title,
                    ocr_summary=pdf_item.ocr_summary,
                )
                self.paired_lessons.append(pair)
                return pair
            self.pending_pdfs.append(pdf_item)
            return None

        return None

    def _find_best_pdf_match(self, video: PendingVideo) -> Optional[PendingPdf]:
        best_score = 0.0
        best_pdf = None
        for pdf in self.pending_pdfs:
            if pdf.batch != video.batch or pdf.teacher_id != video.teacher_id:
                continue
            score = 0.5 if pdf.lesson_key == video.lesson_key else 0.0
            score += self._similarity(video.title, pdf.pdf_title)
            if score > best_score and score >= 0.45:
                best_score = score
                best_pdf = pdf
        return best_pdf

    def _find_best_video_match(self, pdf: PendingPdf) -> Optional[PendingVideo]:
        best_score = 0.0
        best_vid = None
        for vid in self.pending_videos:
            if vid.batch != pdf.batch or vid.teacher_id != pdf.teacher_id:
                continue
            score = 0.5 if vid.lesson_key == pdf.lesson_key else 0.0
            score += self._similarity(vid.title, pdf.pdf_title)
            if score > best_score and score >= 0.45:
                best_score = score
                best_vid = vid
        return best_vid

    @staticmethod
    def _clean_title(text: str) -> str:
        no_urls = YOUTUBE_REGEX.sub("", text)
        no_urls = PDF_URL_REGEX.sub("", no_urls)
        cleaned = " ".join(no_urls.split()).strip(" -|:")
        return cleaned[:120] or "A/L Recorded Lesson"

    @staticmethod
    def _build_pair(
        youtube_url: str,
        youtube_id: str,
        title: str,
        batch: str,
        teacher_id: str,
        teacher_name: str,
        subject: str,
        pdf_url: str,
        pdf_title: str,
        ocr_summary: str,
    ) -> PairedLesson:
        return PairedLesson(
            id=f"rec-{batch}-{youtube_id}",
            batch=batch,
            subject=subject,
            teacherId=teacher_id,
            teacherName=teacher_name,
            title=title,
            unit=f"{batch} {subject.capitalize()} Lesson",
            youtubeUrl=youtube_url,
            youtubeId=youtube_id,
            pdfUrl=pdf_url,
            pdfTitle=pdf_title,
            dateAdded=datetime.now(timezone.utc).strftime("%Y-%m-%d"),
            telegramPaired=True,
            ocrSummary=ocr_summary,
        )

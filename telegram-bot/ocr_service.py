import os
from typing import Optional

try:
    import pdfplumber
except ImportError:
    pdfplumber = None

try:
    import pytesseract
    from PIL import Image
except ImportError:
    pytesseract = None
    Image = None


def extract_text_from_pdf(pdf_path: str, max_pages: int = 5) -> str:
    """
    Extracts searchable Sinhala + English text from a PDF file.
    Uses pdfplumber for digital text PDFs and falls back to pytesseract OCR for scanned pages.
    """
    if not os.path.exists(pdf_path):
        return ""

    extracted_chunks = []

    if pdfplumber is not None:
        try:
            with pdfplumber.open(pdf_path) as pdf:
                for page in pdf.pages[:max_pages]:
                    txt = (page.extract_text() or "").strip()
                    if txt:
                        extracted_chunks.append(txt)
                    elif pytesseract is not None:
                        img = page.to_image(resolution=180).original
                        ocr_txt = pytesseract.image_to_string(img, lang="sin+eng").strip()
                        if ocr_txt:
                            extracted_chunks.append(ocr_txt)
        except Exception:
            pass

    return "\n".join(extracted_chunks).strip()[:2000]


def extract_text_from_image(image_path: str) -> str:
    """Runs Sinhala + English OCR on an image note/screenshot."""
    if not os.path.exists(image_path) or pytesseract is None or Image is None:
        return ""
    try:
        with Image.open(image_path) as img:
            return pytesseract.image_to_string(img, lang="sin+eng").strip()[:2000]
    except Exception:
        return ""


def summarize_ocr_text(raw_text: str, fallback_title: str = "") -> str:
    cleaned = " ".join((raw_text or "").split())
    if not cleaned:
        return f"Indexed PDF document: {fallback_title}" if fallback_title else ""
    return cleaned[:240] + ("..." if len(cleaned) > 240 else "")

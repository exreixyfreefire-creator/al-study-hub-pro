import os
from dataclasses import asdict
from typing import Optional

import requests

from config import BotConfig
from pairing_engine import PairedLesson

try:
    import firebase_admin
    from firebase_admin import credentials, firestore
except ImportError:
    firebase_admin = None
    credentials = None
    firestore = None


class CloudSyncClient:
    """Pushes paired YouTube + PDF lessons to Firebase Firestore and/or Google Sheets webhook."""

    def __init__(self, config: Optional[BotConfig] = None):
        self.config = config or BotConfig()
        self.db = None
        if (
            firebase_admin is not None
            and os.path.exists(self.config.firebase_cred_path)
            and not firebase_admin._apps
        ):
            cred = credentials.Certificate(self.config.firebase_cred_path)
            firebase_admin.initialize_app(cred)
            self.db = firestore.client()

    def push_paired_lesson(self, lesson: PairedLesson) -> bool:
        payload = asdict(lesson)
        pushed = False

        if self.db is not None:
            doc_ref = self.db.collection("al_study_hub").document("content_bundle")
            snap = doc_ref.get()
            data = snap.to_dict() if snap.exists else {"recordings": []}
            recordings = [r for r in data.get("recordings", []) if r.get("id") != lesson.id]
            recordings.insert(0, payload)
            doc_ref.set({"recordings": recordings}, merge=True)
            pushed = True

        if self.config.google_sheets_webhook:
            try:
                res = requests.post(
                    self.config.google_sheets_webhook,
                    json={"action": "appendRecording", "recording": payload},
                    timeout=15,
                )
                pushed = pushed or res.ok
            except Exception:
                pass

        return pushed

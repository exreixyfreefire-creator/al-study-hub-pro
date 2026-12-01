import os
from dataclasses import dataclass, field
from typing import Dict, List, Set


@dataclass(frozen=True)
class BotConfig:
    bot_token: str = os.getenv("TELEGRAM_BOT_TOKEN", "")
    firebase_cred_path: str = os.getenv("FIREBASE_SERVICE_ACCOUNT_JSON", "serviceAccountKey.json")
    google_sheets_webhook: str = os.getenv("GOOGLE_SHEETS_WEBHOOK_URL", "")

    # Strictly monitor ONLY these 10-15 curated Telegram channels/groups (replace with your real chat IDs)
    target_chat_ids: Set[int] = field(
        default_factory=lambda: {
            -1001000000001,  # 2026 Chemistry Video Channel (Dr. Amila Dasanayake)
            -1001000000002,  # 2026 Chemistry PDF Channel
            -1001000000003,  # 2026 Physics Video Channel (Anuradha Perera)
            -1001000000004,  # 2026 Physics PDF Channel
            -1001000000005,  # 2026 Biology Video Channel (Dr. Dinesh Muthugala)
            -1001000000006,  # 2026 Biology PDF Channel
            -1001000000007,  # 2027 Biology Video Channel (Sasanka Dhanujaya)
            -1001000000008,  # 2027 Biology PDF Channel
            -1001000000009,  # 2027 Chemistry Video Channel (Dr. Amila Dasanayake)
            -1001000000010,  # 2027 Physics Video Channel (Anuradha Perera)
            -1001000000011,  # 2027 Combined Maths Video Channel (Ruwan Darshana)
            -1001000000012,  # 2027 Combined Maths PDF Channel
        }
    )

    teacher_keywords: Dict[str, Dict[str, str]] = field(
        default_factory=lambda: {
            "amila": {"id": "t-amila-chem", "name": "Dr. Amila Dasanayake", "subject": "chemistry"},
            "dasanayake": {"id": "t-amila-chem", "name": "Dr. Amila Dasanayake", "subject": "chemistry"},
            "anuradha": {"id": "t-anuradha-phy", "name": "Anuradha Perera", "subject": "physics"},
            "dinesh": {"id": "t-dinesh-bio26", "name": "Dr. Dinesh Muthugala", "subject": "bio"},
            "muthugala": {"id": "t-dinesh-bio26", "name": "Dr. Dinesh Muthugala", "subject": "bio"},
            "sasanka": {"id": "t-sasanka-bio27", "name": "Sasanka Dhanujaya", "subject": "bio"},
            "dhanujaya": {"id": "t-sasanka-bio27", "name": "Sasanka Dhanujaya", "subject": "bio"},
            "ruwan": {"id": "t-ruwan-maths27", "name": "Ruwan Darshana", "subject": "maths"},
            "darshana": {"id": "t-ruwan-maths27", "name": "Ruwan Darshana", "subject": "maths"},
        }
    )

    def is_allowed_chat(self, chat_id: int) -> bool:
        return chat_id in self.target_chat_ids

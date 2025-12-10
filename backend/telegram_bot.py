from __future__ import annotations

import requests


class TelegramBot:
    def __init__(self, token: str | None, chat_id: str | None) -> None:
        self.token = token
        self.chat_id = chat_id

    def send_message(self, text: str) -> None:
        if not self.token or not self.chat_id:
            raise ValueError("Telegram bot token or chat ID is not configured.")

        url = f"https://api.telegram.org/bot{self.token}/sendMessage"
        response = requests.post(
            url,
            json={"chat_id": self.chat_id, "text": text},
            timeout=10,
        )
        response.raise_for_status()


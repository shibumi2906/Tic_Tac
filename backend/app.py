from __future__ import annotations

import random
import string
from pathlib import Path

from flask import Flask, jsonify, send_from_directory

from backend.config import settings
from backend.telegram_bot import TelegramBot


BASE_DIR = Path(__file__).resolve().parent.parent
FRONTEND_DIR = BASE_DIR / "frontend"

app = Flask(__name__, static_folder=str(FRONTEND_DIR), static_url_path="")
telegram_bot = TelegramBot(settings.telegram_bot_token, settings.telegram_chat_id)


def _generate_promo_code(length: int = 5) -> str:
    alphabet = string.ascii_uppercase + string.digits
    return "".join(random.choices(alphabet, k=length))


@app.route("/")
def index() -> tuple[str, int] | bytes:
    return send_from_directory(app.static_folder, "index.html")


@app.route("/<path:path>")
def static_proxy(path: str):
    target = FRONTEND_DIR / path
    if target.exists():
        return send_from_directory(app.static_folder, path)
    return send_from_directory(app.static_folder, "index.html")


@app.post("/api/win")
def api_win():
    code = _generate_promo_code()
    try:
        telegram_bot.send_message(f"Victory! Promo code issued: {code}")
    except Exception as exc:  # pragma: no cover - minimal logging
        app.logger.error("Failed to send Telegram win notification: %s", exc)
        return jsonify({"error": "failed to notify"}), 500
    return jsonify({"code": code})


@app.post("/api/lose")
def api_lose():
    try:
        telegram_bot.send_message("Loss")
    except Exception as exc:  # pragma: no cover - minimal logging
        app.logger.error("Failed to send Telegram lose notification: %s", exc)
        return jsonify({"error": "failed to notify"}), 500
    return jsonify({"status": "ok"})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)


# Tic-Tac-Toe (Player vs Computer) with Telegram Alerts

Элегантная версия крестиков-ноликов для женской аудитории 25–40 лет. Фронтенд на ванильном JS, бэкенд на Flask с Gunicorn, отправка событий в Telegram, запуск через Docker / Docker Compose.

## Запуск в Docker

1) Скопируйте `.env.example` в `.env` и пропишите значения:
   - `TELEGRAM_BOT_TOKEN` — 8511633524:AAEmfk_BZac1lIsGNpaUK-10oWbakeInOuI
   - `TELEGRAM_CHAT_ID` — chat_id, куда слать уведомления
2) Соберите и запустите:
   ```bash
   docker-compose up --build
   ```
3) Откройте `http://localhost:5000`.

## Локальный запуск без Docker

```bash
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\\Scripts\\activate
pip install -r backend/requirements.txt
export FLASK_APP=backend.app:app
flask run --host=0.0.0.0 --port=5000
```

## Архитектура

- `frontend/` — статические файлы, отдаваемые с корня `/`.
- `backend/app.py` — Flask-приложение, API `/api/win` и `/api/lose`, генерация промокода, отправка в Telegram.
- `backend/telegram_bot.py` — минимальный клиент Telegram Bot API.
- `Dockerfile` + `docker-compose.yml` — прод-стек на Gunicorn.

## API

- `POST /api/win` — генерирует 5-символьный промокод (A-Z, 0-9), шлёт в Telegram сообщение: `Victory! Promo code issued: [CODE]`, возвращает `{ "code": "ABCDE" }`.
- `POST /api/lose` — шлёт в Telegram сообщение: `Loss`, возвращает `{ "status": "ok" }`.

## Настройки Telegram

**Telegram-бот:** [@krestiknoluk_bot](https://t.me/krestiknoluk_bot)

1) Создайте бота через @BotFather, получите токен.
2) Узнайте `chat_id` (например, написав боту и открыв `https://api.telegram.org/bot<token>/getUpdates`).
3) Пропишите токен и chat_id в `.env`.

## Дизайн

Пастельные цвета (dusty rose, sage, beige), шрифты Playfair Display (заголовки) + Inter (текст), минимальный JS, SVG-иконки для фигур.


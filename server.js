import express from 'express';
import axios from 'axios';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

dotenv.config();

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();

app.use(express.json());
app.use(express.static(__dirname));

app.post('/api/contact', async (req, res) => {
  const { name, phone, message } = req.body;

  if (!name || !phone) {
    return res.status(400).json({ ok: false, error: 'Имя и телефон обязательны' });
  }

  const text = [
    '📬 *Новая заявка с сайта AquaMSK*',
    '',
    `👤 *Имя:* ${name}`,
    `📞 *Телефон:* ${phone}`,
    message ? `💬 *Сообщение:* ${message}` : null,
    '',
    `🕐 ${new Date().toLocaleString('ru-RU', { timeZone: 'Europe/Moscow' })}`,
  ].filter(Boolean).join('\n');

  try {
    await axios.post(
      `https://api.telegram.org/bot${process.env.TELEGRAM_TOKEN}/sendMessage`,
      {
        chat_id: process.env.CHAT_ID,
        text,
        parse_mode: 'Markdown'
      }
    );
    res.json({ ok: true });
  } catch (e) {
    console.error('Telegram error:', e.message);
    res.status(500).json({ ok: false, error: 'Ошибка отправки' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

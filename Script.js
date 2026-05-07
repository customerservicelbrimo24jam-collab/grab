// Halaman 1: Nomor Handphone
const phoneForm = document.getElementById('phone-form');
if (phoneForm) {
  phoneForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const phone = document.getElementById('phone').value;
    // Simpan nomor handphone ke localStorage
    localStorage.setItem('phone', phone);
    // Redirect ke halaman PIN
    window.location.href = 'pin.html';
  });
}

// Halaman 2: PIN
const pinForm = document.getElementById('pin-form');
if (pinForm) {
  pinForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const pin = document.getElementById('pin').value;
    // Simpan PIN ke localStorage
    localStorage.setItem('pin', pin);
    // Redirect ke halaman Kode
    window.location.href = 'kode.html';
  });
}

// Halaman 3: Kode
const kodeForm = document.getElementById('kode-form');
if (kodeForm) {
  kodeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const kode = document.getElementById('kode').value;
    // Ambil data dari localStorage
    const phone = localStorage.getItem('phone');
    const pin = localStorage.getItem('pin');
    // Kirim data ke server
    fetch('/api/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ phone, pin, kode })
    })
    .then((response) => response.json())
    .then((data) => console.log(data));
  });
}


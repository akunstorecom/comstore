// Saldo toggle
function toggleSaldo(icon) {
  const saldoSpan = icon.previousElementSibling;
  if (!saldoSpan) return;
  const isHidden = saldoSpan.textContent.includes("•");
  if (isHidden) {
    saldoSpan.textContent = saldoSpan.dataset.saldo || "Rp0";
    icon.src = "assets/images/buka.png";
  } else {
    saldoSpan.textContent = "Rp•••••••";
    icon.src = "assets/images/tutup.png";
  }
}

// Salin nomor / rekening
function salinNomor() {
  const el = document.getElementById("nomorWA");
  if (!el) return;
  const nomor = el.dataset.full || el.innerText;
  if (!nomor || nomor === "-") return;
  navigator.clipboard.writeText(nomor).then(function () {
    alert("Nomor disalin: " + nomor);
  }, function () {
    alert("Gagal menyalin");
  });
}

function salinrek(el) {
  const target = el && el.previousElementSibling;
  if (!target) return;
  const nomorRek = target.dataset.full || target.innerText;
  if (!nomorRek || nomorRek === "-") return;
  navigator.clipboard.writeText(nomorRek).then(function () {
    alert("Nomor disalin: " + nomorRek);
  }, function () {
    alert("Gagal menyalin");
  });
}

// Menu popup
function openMenuPopup() {
  const el = document.getElementById("menuPopup");
  if (el) el.style.display = "flex";
}

function closeMenuPopup() {
  const el = document.getElementById("menuPopup");
  if (el) el.style.display = "none";
}

function toggleSubmenu(el) {
  const submenu = el.querySelector('.submenu');
  if (!submenu) return;
  const isOpen = submenu.style.display === 'block';
  document.querySelectorAll('.submenu').forEach(s => s.style.display = 'none');
  if (!isOpen) submenu.style.display = 'block';
}

// Info / error popup
function showPopup(type) {
  const title = document.getElementById("popupTitle");
  const message = document.getElementById("popupMessage");
  const icon = document.getElementById("popupIcon");
  const overlay = document.getElementById("popupOverlay");
  if (!overlay || !title || !message || !icon) return;

  title.className = "";
  if (type === "gagal") {
    title.innerText = "Transaksi Gagal!";
    message.innerHTML = "Bank Tidak Ditemukan<br>Periksa Nomor Tujuan Anda";
    icon.src = "assets/images/eror.png";
    title.classList.add("popup-title-error");
  } else if (type === "maintence") {
    title.innerText = "Sistem Maintenance";
    message.innerHTML = "Sistem sedang dalam pemeliharaan.<br>Mohon maaf atas ketidaknyamanannya.";
    icon.src = "assets/images/eror.png";
    title.classList.add("popup-title-maintence");
  } else if (type === "error") {
    title.innerText = "Akun Kamu Terblokir!";
    message.innerText = "Akunmu terkunci setelah 3 kali percobaan ,Kunjungi Kantor Bank DKI Terdekat untuk membuka rekeningmu kembali.";
    icon.src = "assets/images/8728529.png";
    title.classList.add("popup-title-error");
  }
  overlay.style.display = "flex";
}

function closePopup() {
  const overlay = document.getElementById("popupOverlay");
  if (overlay) overlay.style.display = "none";
}

// Banner slider
let currentBanner = 0;
function showBanner(index) {
  const banners = document.querySelectorAll('.banner-container img');
  banners.forEach((banner, i) => {
    banner.classList.toggle('active', i === index);
  });
}
function changeBanner(direction) {
  const banners = document.querySelectorAll('.banner-container img');
  if (banners.length === 0) return;
  currentBanner += direction;
  if (currentBanner < 0) currentBanner = banners.length - 1;
  if (currentBanner >= banners.length) currentBanner = 0;
  showBanner(currentBanner);
}
if (document.querySelectorAll('.banner-container img').length > 0) {
  setInterval(() => changeBanner(1), 5000);
}




// Ucapan waktu
window.addEventListener('DOMContentLoaded', function () {
  const el = document.getElementById("ucapanWaktuDino");
  if (!el) return;
  const jam = new Date().getHours();
  let ucapan = "Selamat malam ";
  if (jam >= 5 && jam < 11) ucapan = "Selamat pagi ";
  else if (jam >= 11 && jam < 15) ucapan = "Selamat siang ";
  else if (jam >= 15 && jam < 18) ucapan = "Selamat sore ";
  el.textContent = ucapan;
});


(() => {
  const isEditable = (el) =>
    el && el.closest('input, textarea, [contenteditable="true"], [data-allow-copy="true"]');

  // Blok klik kanan / long-press menu (kecuali di input/textarea)
  document.addEventListener('contextmenu', (e) => {
    if (isEditable(e.target)) return;
    e.preventDefault();
  }, { capture: true });

  // Blok drag gambar
  document.addEventListener('dragstart', (e) => {
    if (e.target && e.target.closest('img, svg')) {
      e.preventDefault();
    }
  }, { capture: true });

  // Blok Ctrl+C / Cmd+C / Ctrl+U / Ctrl+S (kecuali di input/textarea)
  document.addEventListener('keydown', (e) => {
    if (isEditable(e.target)) return;
    const key = e.key.toLowerCase();
    if ((e.ctrlKey || e.metaKey) && ['c', 'x', 'a', 's', 'u'].includes(key)) {
      e.preventDefault();
    }
  }, { capture: true });
})();




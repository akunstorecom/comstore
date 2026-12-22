let bankTerpilih = null;

function loadMetodeTopUp() {
  const metode = document.getElementById('metodeTopUp').value;
  const list = document.getElementById('listMetode');
  list.innerHTML = '';
  bankTerpilih = null;

  let items = [];
  if (metode === 'bank') {
    items = [
      { nama: "BANK BRI", logo: "bank-bri-logo-png_.png" },
      { nama: "BANK BNI", logo: "bank-bni-logo-png.png" },
      { nama: "BANK MANDIRI", logo: "bankmandiri.png" },
      { nama: "PERMATA BANK", logo: "permata-bank-logo-png.png" }
    ];
  } else if (metode === 'ewallet') {
    items = [
      { nama: "OVO", logo: "ovoe.png" },
      { nama: "Gopay", logo: "gopay-logo.png" },
      { nama: "Linkaja", logo: "link-aja-logo.png" },
      { nama: "Dana", logo: "danaaa.png" }
    ];
  }

  items.forEach(data => {
    const div = document.createElement('div');
    div.className = 'item-topup';
    div.innerHTML = `<img src="${data.logo}" width="24" height="24"><span>${data.nama}</span>`;
    div.onclick = () => {
      bankTerpilih = data;
      document.querySelectorAll('.item-topup').forEach(el => el.style.background = '');
      div.style.background = '#e0f7ff';
    };
    list.appendChild(div);
  });
}

function openPembayaran() {
  document.getElementById("popup").style.display = "flex";
}

function closePembayaran() {
  document.getElementById("popup").style.display = "none";
}

function konfirmasiTransfer() {
  closePembayaran();
  alert("Pembayaran Top Up sedang diperiksa, mohon ditunggu.");
}

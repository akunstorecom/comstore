const pulsaData = {
  telkomsel: [
    { nama: "Telkomsel 10K", harga: "Rp 11.000", img: "assets/images/tekomsel.jpg" },
    { nama: "Telkomsel 20K", harga: "Rp 21.000", img: "assets/images/tekomsel.jpg" }
  ],
  axis: [
    { nama: "Axis 5K", harga: "Rp 6.000", img: "assets/images/exis.png" },
    { nama: "Axis 15K", harga: "Rp 16.000", img: "assets/images/exis.png" }
  ],
  indosat: [{ nama: "Indosat 10K", harga: "Rp 11.500", img: "assets/images/indosat.webp" }],
  tri: [{ nama: "Tri 10K", harga: "Rp 10.800", img: "assets/images/im3.webp" }],
  smartfren: [{ nama: "Smartfren 10K", harga: "Rp 11.200", img: "assets/images/smart.webp" }]
};

function loadProducts() {
  const op = document.getElementById("operatorSelect").value;
  const defaultProduk = document.getElementById("defaultProduk");
  const list = document.getElementById("productList");
  if (!op) {
    defaultProduk.style.display = "block";
    list.style.display = "none";
    list.innerHTML = "";
    return;
  }
  defaultProduk.style.display = "none";
  list.style.display = "block";
  list.innerHTML = "";
  (pulsaData[op] || []).forEach(item => {
    const div = document.createElement("div");
    div.className = "produk-item";
    div.innerHTML = `<img src="${item.img}"><div class="produk-info"><strong>${item.nama}</strong><span>${item.harga}</span></div>`;
    div.onclick = () => openDetail(item.nama, item.harga);
    list.appendChild(div);
  });
}

function openDetail(nama, harga) {
  document.getElementById("detailTitle").innerText = nama;
  document.getElementById("detailPrice").innerText = harga;
  document.getElementById("popupDetail").style.display = "block";
}

function closeDetail() {
  document.getElementById("popupDetail").style.display = "none";
  alert("Pembelian diproses!");
}

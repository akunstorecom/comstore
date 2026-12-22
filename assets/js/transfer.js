const BANKS = [
  "BANK BRI","BANK MANDIRI","PERMATA BANK","CIMB Niaga Syariah","BII Syariah","OCBC NISP Syariah","Bank Permata Syariah",
  "Bank pembangunan daerah","Bank Nagari Syariah","Bank BPD Aceh Syariah","Bank DKI Syariah",
  "Bank Kalbar Syariah","Bank Kalsel Syariah","Bank NTB Syariah","Bank Riau Kepri Syariah",
  "Bank Sumsel Babel Syariah","Bank Sumut Syariah","Bank Kaltim Syariah","Bank Arta Niaga Kencana",
  "Artamedia Bank","Bank Asia Pacific","Bank Asiatic","Bank Bahari","Bank Barclays Indonesia",
  "Bank Dagang Bali","Bank Dai-Ichi Kangyo Indonesia","Bank Danpac","Bank Dharmala","Bank Duta",
  "Bank Ekspor Indonesia","Bank Ficorinvest","Bank Global International","Bank Haga","Bank Harapan Sentosa",
  "Bank Hastin","Bank IBJ Indonesia","Bank IFI","Bank Indonesia Raya","ING Indonesia Bank",
  "Bank Intan","Jayabank International","Keppel Tat Lee Buana Bank","Lippo Bank","Bank Mashill",
  "Bank Merincorp","Bank Metropolitan","Bank Modern","Bank Nusa Nasional","Bank OCBC Indonesia",
  "Bank Paribas-BBD Indonesia","Bank Patriot","Bank Pelita","Bank Pikko","Bank Pos Nusantara",
  "Bank Prasidha Utama","Prima Express Bank","Bank Putera Multikarsa","Bank Rama","Bank Ratu",
  "Bank Risjad Salim Internasional","Bank Sakura Swadharma","Bank Societe Generale Indonesia",
  "Bank Summa","Bank Surya","Bank Tamara","Bank Tata","Bank Tiara","Tokai Lippo Bank",
  "Bank UFJ Indonesia","Bank UOB Indonesia","Bank Umum Nasional","Bank Umum Servitia","Bank Unibank",
  "Bank Universal","Bank Windu Kentjana","Bank Sentral Republik Indonesia"
];
const EWALLETS = ["OVO","Dana","ShopeePay","GoPay","LinkAja","Jenius Pay","SeaBank","QRIS-PT.AGENCY TIGOHOST IDN","Other E-Wallet"];

let chosenCategory = null;
let chosenBank = null;

function formatRupiah(num) {
  return 'Rp ' + Number(num || 0).toLocaleString('id-ID');
}

function maskAccount(acc) {
  const s = String(acc || '');
  if (s.length <= 6) return s;
  return s.slice(0, 3) + '****' + s.slice(-3);
}

function showBRImoNotif(success) {
  const notif = document.createElement('div');
  notif.innerHTML = `
    <div style="background:${success ? '#4CAF50' : '#F44336'};color:white;padding:15px 30px;border-radius:8px;font-size:16px;font-weight:bold;box-shadow:0 2px 6px rgba(0,0,0,0.2);position:relative;display:flex;align-items:center;gap:10px;min-width:250px;">
      <img src="assets/images/donne.png" style="width:28px;height:28px;background:white;border-radius:50%;display:${success?'block':'none'}">
      <img src="assets/images/erorwarning.png" style="width:28px;height:28px;background:white;border-radius:50%;display:${success?'none':'block'}">
      <span>${success ? 'Transfer Berhasil' : 'Transfer Gagal'}</span>
      <img src="assets/images/tututpp.png" style="width:18px;height:18px;position:absolute;top:8px;right:8px;cursor:pointer;" onclick="this.parentElement.parentElement.remove()">
    </div>`;
  notif.style.cssText = 'position:fixed;top:20px;left:50%;transform:translateX(-50%);z-index:99999;';
  document.body.appendChild(notif);
  setTimeout(() => notif.remove(), 4000);
}

document.addEventListener('DOMContentLoaded', () => {
  const bankPicker = document.getElementById('bankPicker');
  const pickerPanel = document.getElementById('pickerPanel');
  const bankList = document.getElementById('bankList');
  const bankLabel = document.getElementById('bankLabel');
  const searchBank = document.getElementById('searchBank');
  const btnBank = document.getElementById('btnBank');
  const btnEwallet = document.getElementById('btnEwallet');
  const submitTransfer = document.getElementById('submitTransfer');
  const pinSubmit = document.getElementById('pinSubmit');
  const stepForm = document.getElementById('stepForm');
  const stepReceipt = document.getElementById('stepReceipt');

  function renderBankList(list) {
    bankList.innerHTML = '';
    if (!list.length) {
      bankList.innerHTML = '<div style="color:var(--muted);padding:8px">Pilih kategori (BANK / E-Wallet)</div>';
      return;
    }
    list.forEach(name => {
      const btn = document.createElement('div');
      btn.className = 'bank-item';
      btn.innerHTML = `<div>${name}</div><div style="font-size:12px;color:var(--muted)">Klik untuk pilih</div>`;
      btn.onclick = () => {
        chosenBank = name;
        bankLabel.textContent = name;
        pickerPanel.style.display = 'none';
      };
      bankList.appendChild(btn);
    });
  }

  bankPicker.addEventListener('click', () => {
    pickerPanel.style.display = pickerPanel.style.display === 'block' ? 'none' : 'block';
    searchBank.value = '';
    renderBankList([]);
  });

  btnBank.addEventListener('click', () => { chosenCategory = 'BANK'; renderBankList(BANKS); });
  btnEwallet.addEventListener('click', () => { chosenCategory = 'E-WALLET'; renderBankList(EWALLETS); });

  searchBank.addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    if (!chosenCategory) return;
    const src = chosenCategory === 'BANK' ? BANKS : EWALLETS;
    renderBankList(src.filter(x => x.toLowerCase().includes(q)));
  });

  submitTransfer.addEventListener('click', () => {
    const nama = document.getElementById('namaPenerima').value.trim();
    const no = document.getElementById('nomorRek').value.trim();
    const nom = parseFloat(document.getElementById('nominal').value);
    if (!chosenBank) return alert('Pilih Bank / E-Wallet terlebih dahulu.');
    if (!nama) return alert('Masukkan nama penerima.');
    if (!no) return alert('Masukkan nomor rekening / ID e-wallet.');
    if (!nom || nom <= 0) return alert('Masukkan nominal yang valid.');
    window.pendingTransfer = { nama, no, nom, bank: chosenBank, note: document.getElementById('catatan').value.trim() };
    document.getElementById('pinOverlay').style.display = 'flex';
  });

  pinSubmit.addEventListener('click', () => {
    const inputPIN = document.getElementById('pinInput').value.trim();
    document.getElementById('pinOverlay').style.display = 'none';
    document.getElementById('pinInput').value = '';
    if (inputPIN === '123456') {
      localStorage.setItem('lastTransaction', JSON.stringify(window.pendingTransfer));
      showBRImoNotif(true);
      generateReceipt(window.pendingTransfer);
    } else {
      showBRImoNotif(false);
    }
  });

  function generateReceipt(data) {
    const now = new Date();
    const dtString = now.toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'medium' });
    const ref = 'REF' + Math.floor(100000 + Math.random() * 899999);
    document.getElementById('r_datetime').textContent = dtString + ' WIB';
    document.getElementById('r_total').textContent = formatRupiah(data.nom);
    document.getElementById('r_ref').textContent = '#' + ref;
    document.getElementById('r_sumber').textContent = 'IZUNA WINATTA';
    document.getElementById('r_sumber_acc').textContent = 'BANK DKI - 3544****625';
    document.getElementById('r_tujuan_nama').textContent = data.nama;
    document.getElementById('r_tujuan_acc').textContent = (data.bank || 'Bank') + ' - ' + maskAccount(data.no);
    document.getElementById('r_nominal').textContent = formatRupiah(data.nom);
    document.getElementById('r_fee').textContent = 'Rp 2.500';
    document.getElementById('r_note').textContent = data.note || '---';
    stepForm.style.display = 'none';
    stepReceipt.style.display = 'block';
  }

  document.getElementById('shareBtn').addEventListener('click', () => {
    const txt = `Bukti Transfer\nRef: ${document.getElementById('r_ref').textContent}\nTotal: ${document.getElementById('r_total').textContent}\nKe: ${document.getElementById('r_tujuan_nama').textContent} (${document.getElementById('r_tujuan_acc').textContent})\nNominal: ${document.getElementById('r_nominal').textContent}`;
    navigator.clipboard?.writeText(txt).then(() => alert('Bukti singkat disalin ke clipboard.'));
  });

  // Jika dibuka dari shortcut E-Statement
  if (window.location.hash === '#statement') {
    const saved = localStorage.getItem('lastTransaction');
    if (saved) generateReceipt(JSON.parse(saved));
  }
});

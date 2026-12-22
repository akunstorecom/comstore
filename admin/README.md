# JakOne Mobile — Admin Panel

Struktur halaman admin (masing-masing halaman sudah menyatukan `<style>` dan `<script>` di dalam file HTML-nya, tanpa file CSS/JS terpisah):

- `admin/login.html` — Login admin (dengan konfirmasi)
- `admin/index.html` — Dashboard statistik, saldo, transaksi pending, dan aksi cepat
- `admin/users.html` — CRUD data nasabah, ubah saldo, bekukan/aktifkan rekening
- `admin/transactions.html` — Kelola semua transaksi, ubah status Sukses/Gagal, input manual, export CSV
- `admin/rewards.html` — Kelola program reward & status promo
- `admin/notifications.html` — Log notifikasi masuk (`incoming` saja, sesuai aturan mutasi masuk)
- `admin/settings.html` — Konfigurasi Firebase RTDB URL, biaya admin, mode maintenance, backup JSON, reset DB

## Konfirmasi Aksi
Setiap aksi (login, logout, tambah/edit/hapus nasabah, input/ubah status/hapus transaksi, export CSV, ubah reward, simpan pengaturan, backup, reset DB) melewati modal konfirmasi `confirmAction(...)`.

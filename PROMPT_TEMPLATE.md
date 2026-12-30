# Master Prompt — LMS & LKPD Digital (Offline-First HTML/CSS/JS)

Gunakan prompt di bawah ini untuk membuat proyek serupa dari nol. Ganti bagian di dalam tanda kurung siku `[...]` sesuai kebutuhan sekolah, mata pelajaran, atau kelas Anda.

---

Saya ingin kamu bertindak sebagai **Senior Front-End Engineer & UI/UX Designer** untuk membangun website **LMS & LKPD Digital** berbasis HTML, CSS, dan JavaScript murni (static/offline-first).

### 1. Konteks & Identitas Proyek
- **Instansi / Sekolah**: `[NAMA SEKOLAH, contoh: SMP TELKOM MAKASSAR]`
- **Mata Pelajaran / Program**: `[MATA PELAJARAN, contoh: Koding & Kecerdasan Artifisial]`
- **Kelas & Semester**: `[KELAS & SEMESTER, contoh: Kelas 8 Semester 2]`
- **Jumlah Pertemuan Awal**: `[14]` pertemuan (dapat ditambah/dikurangi dari panel admin).
- **Logo**: Gunakan file lokal `assets/logo.jpg` pada seluruh halaman (header, sidebar, halaman login, serta favicon).
- **Target Lingkungan**: Wajib berjalan mulus secara **offline** langsung dari protokol `file://` tanpa build step (tanpa Node/Webpack/React), tanpa backend/database server, dan tanpa ketergantungan CDN wajib untuk fungsi inti.

---

### 2. Struktur Folder Proyek
Buat struktur folder yang rapi dan konsisten:
```text
/
├── index.html          # Dashboard utama siswa (overview, tile pertemuan, progres, feed, to-do)
├── login.html          # Halaman login gerbang utama (split-screen hero + form SSO)
├── admin.html          # Panel Manajemen khusus akun Pegawai/Guru
├── folder.html         # Halaman khusus isi folder per pertemuan (folder.html?p=<num>&f=<folderId>)
├── meeting.html        # Template dinamis pertemuan selain Pertemuan 1 (atau per pertemuan)
├── assets/
│   ├── styles.css      # Design system utama ala LMS modern / DIGITS (token warna, layout, komponen, responsif)
│   ├── login.css       # Styling khusus halaman login split-screen
│   ├── logo.jpg        # Logo sekolah
│   ├── login-hero.jpg  # Ilustrasi panel kiri halaman login
│   ├── app.js          # State management, localStorage, IndexedDB, progress engine, modal, toast, link embed
│   ├── lms-shell.js    # Shell global: header, breadcrumb, sidebar drawer dinamis, auth guard, modal logout
│   └── doc-viewer.js   # Viewer dokumen offline zero-dependency (PPTX, DOCX, XLSX, CSV, MD, ZIP)
├── PERTEMUAN 1/
│   ├── index.html      # Halaman ringkasan Pertemuan 1
│   ├── Materi/         # Aset materi lokal (gambar/slide/pdf)
│   └── LKPD/
│       ├── LKPD 1 - [Judul]/index.html
│       ├── LKPD 2 - [Judul]/index.html
│       └── Tes Formatif/index.html
└── PERTEMUAN 2/ ... PERTEMUAN 14/
    └── LKPD/
```

---

### 3. Desain UI/UX (Gaya LMS Modern / DIGITS)
- Gunakan palet warna bersih dan profesional (latar `#f4f6fb` / putih kartu `#ffffff`, aksen utama navy/slate-indigo `#3d426b`–`#4a4f7c`, aksen sekunder sesuai kategori folder seperti biru/ungu/oranye/navy, border halus, shadow lembut, radius kartu modern).
- Tipografi rapi, kontras jelas, responsif untuk desktop, tablet, dan mobile.
- **Global Shell (`assets/lms-shell.js`)**:
  - Top bar dengan tombol menu sidebar, logo + nama sekolah, breadcrumb dinamis, tombol `Panel Manajemen` (khusus Pegawai), serta tombol profil/akun.
  - Klik tombol akun/profil membuka **modal konfirmasi keluar** (`Keluar` / `Batal`), bukan modal edit profil yang membingungkan.
  - Sidebar drawer di sisi kiri berisi:
    1. Indikator **Progres Pertemuan Aktif** (progress bar + persentase).
    2. **Navigasi Utama** dengan ikon SVG rapi (bukan huruf teks): `Panel Manajemen` (khusus Pegawai), `Beranda Siswa`, `Folder LKPD (P1)`.
    3. **Daftar Pertemuan** yang dirender secara dinamis dari konfigurasi (mengabaikan status `hidden`).
    4. Tombol `Keluar (Logout)` di bagian bawah.

---

### 4. Sistem Autentikasi & Hak Akses
- Semua halaman utama wajib melewati gerbang `login.html` jika belum ada sesi aktif di `localStorage`.
- **Halaman Login (`login.html`)**:
  - Desain *split-screen*: panel kiri visual merah/aksen dengan ilustrasi `assets/login-hero.jpg`, panel kanan form login dengan logo, tab pilihan peran (**Siswa** / **Pegawai**), input username (NIS/NIP), input password dengan toggle lihat/sembunyikan sandi, serta validasi error yang jelas.
- **Akun Default**:
  1. **Siswa**: username `[123456]`, password `[123456]` → diarahkan ke `index.html`.
  2. **Pegawai/Guru**: username `[26000054]`, password `[@Arya571158]` → diarahkan ke `admin.html`.
- **Pembatasan Akses Pertemuan "Segera"**:
  - Pertemuan berstatus aktif (`active`) dapat dibuka oleh Siswa & Pegawai sebagai akordeon di sidebar dan tile aktif di dashboard.
  - Pertemuan berstatus non-aktif/berlabel **Segera** (`upcoming` atau `hidden`):
    - Untuk akun **Siswa**: tidak bisa dibuka. Tampilkan tombol terkunci dengan ikon gembok di sidebar, lencana gembok pada tile di `index.html`, dan notifikasi *toast* saat diklik.
    - Tambahkan **proteksi URL langsung** di `lms-shell.js`: jika Siswa mencoba membuka URL pertemuan berlabel `Segera`/`hidden` secara langsung, otomatis redirect kembali ke `index.html` dan tampilkan pesan via `sessionStorage`.
    - Untuk akun **Pegawai**: tetap dapat dibuka (dengan label `Segera`) agar guru bisa menyiapkan materi lebih dulu.

---

### 5. Dashboard Siswa (`index.html`)
- **Kartu Status Pengerjaan & Capaian Terbaik**:
  - Seluruh angka (`Belum`, `Draft`, `Selesai`, persentase `%`, dan label tombol aksi selanjutnya seperti `Mulai LKPD 1 →`) dihitung **secara dinamis** dari capaian pengerjaan pada **semua pertemuan yang berstatus aktif** menggunakan fungsi terpusat (`getMeetingProgress()`, `getActiveProgress()`, `getNextLesson()`).
- **Grid Tile Pertemuan**:
  - Filter `Semua`, `Aktif`, `Segera`.
  - Menampilkan badge status aktif/terkunci sesuai peran login.
- **Kartu Materi Utama**: Ringkasan & thumbnail pertemuan aktif.
- **Sapa & Catatan (Feed)**: Pengumuman/pesan dari guru atau siswa dengan fitur suka dan tambah pesan.
- **To-Do List**: Daftar tugas (`To Do`, `Doing`, `Done`) yang sinkron dengan progres.

---

### 6. Panel Manajemen Pegawai (`admin.html`)
Sediakan antarmuka tab yang mudah dipakai guru:
1. **Kelola Pertemuan**: Tambah/kurangi jumlah pertemuan, edit judul, label singkat, deskripsi, dan ubah status (`active` / `upcoming` Segera / `hidden`).
2. **Kelola Folder per Pertemuan**: Tambah, edit, hapus, dan atur urutan kartu **folder langsung di dalam setiap pertemuan** (kategori: `Materi`, `LKPD`, `Asesmen`, atau kustom; pilih warna, ikon, deskripsi, status tampil).
3. **Input & Kelola Materi**:
   - Upload file lokal (`PDF`, `PPTX`, `DOCX`, `XLSX`, `CSV`, `MD`, `ZIP`, gambar, dsb.) yang disimpan di **IndexedDB** agar kuat menyimpan file besar secara offline.
   - Input materi berbentuk **link/URL eksternal**.
   - Pilih folder tujuan penyimpanan (misal file kategori materi otomatis tersimpan & tampil di dalam folder `Materi`).
   - Fitur **Show / Hide** untuk menampilkan atau menyembunyikan isi file/folder dari tampilan siswa.
4. **Moderasi Sapa & Catatan**: Kelola atau hapus pengumuman/pesan pada feed dashboard.
5. **Pengaturan & Backup**: Ekspor/impor konfigurasi dan data ke format JSON.

---

### 7. Halaman Folder & Sistem Preview Siswa (Tanpa Unduh)
- **`folder.html`**: Menampilkan daftar file/link berdasarkan `?p=<nomor_pertemuan>&f=<folderId>`, dilengkapi tab filter folder, status baca, tombol `Buka Preview`, dan `Unduh`.
- **Preview File Lokal Tanpa Unduh (`assets/doc-viewer.js`)**:
  - `PDF` dan gambar tampil langsung di modal preview.
  - `PPTX`, `DOCX`, `XLSX`, `CSV`, `MD`, `ZIP` dapat dibuka dan dirender secara **offline di browser tanpa library eksternal/CDN**.
- **Preview Link Pintar (`buildLinkEmbedInfo()` & `openLinkPreview()`)**:
  - Mendukung embed otomatis untuk **YouTube**, **Vimeo**, **Google Drive/Docs/Slides/Sheets**, dan **Canva** (`/design/.../view?embed`, hindari duplikasi `/view/view?embed`).
  - Mendukung paste kode `<iframe src="...">` penuh.
  - Deteksi khusus URL `*.my.canva.site` (yang diblokir header keamanan Canva untuk iframe) dan tampilkan panduan yang jelas bagi guru/siswa agar memakai link *Embed Canva* bila ingin tampil tanpa membuka tab baru.

---

### 8. Format Penyimpanan Data (Client-Side)
- **`localStorage`**: Sesi login, konfigurasi pertemuan & folder, progres LKPD/Tes Formatif, identitas kelompok/siswa, feed catatan, dan to-do list.
- **`IndexedDB`**: Blob file unggahan guru agar kapasitas penyimpanan jauh lebih besar daripada `localStorage`.

---

### 9. Lembar Kerja Interaktif (Contoh Struktur LKPD Pertemuan 1)
Untuk setiap LKPD di dalam folder `PERTEMUAN 1/LKPD/`:
- **Auto-save** ke `localStorage` setiap siswa mengetik/memilih jawaban.
- **Identitas kelompok/siswa** (Kelompok, Kelas, Anggota) otomatis sinkron.
- **Progress bar live** di dalam LKPD yang langsung memperbarui persentase di sidebar & dashboard utama.
- **Tes Formatif**: Soal pilihan ganda dengan penilaian & pembahasan otomatis, plus soal uraian.
- Sediakan tombol **Simpan / Selesai** dan **Cetak / Export PDF** yang rapi (`@media print`).

---

### 10. Standar Verifikasi & Kualitas
Setelah implementasi selesai:
1. Pastikan tidak ada error sintaks JS (`node --check` pada semua file `.js` dan skrip inline HTML).
2. Pastikan navigasi relatif bekerja pada semua kedalaman folder (`./`, `../`, `../../`) melalui atribut `data-base` di `<body>`.
3. Uji alur utama untuk kedua peran (`siswa` dan `pegawai`), termasuk:
   - Login & redirect sesuai peran.
   - Modal konfirmasi keluar (`Keluar` / `Batal`).
   - Upload & preview file lokal tanpa unduh serta show/hide isi folder.
   - Preview link (YouTube/Drive/Canva).
   - Kalkulasi progres dinamis di dashboard & sidebar.
   - Penguncian pertemuan `Segera` di sidebar, tile dashboard, dan URL langsung untuk akun `siswa`.
4. Verifikasi tampilan visual di browser agar rapi, tidak ada elemen tumpang tindih, ikon tajam, dan responsif.

Mulailah dengan merancang struktur file dan design token CSS, lalu bangun modul inti (`app.js`, `lms-shell.js`, `doc-viewer.js`), dilanjutkan dengan `login.html`, `index.html`, `admin.html`, `folder.html`, dan halaman LKPD.

/* ==========================================================================
   SMP TELKOM MAKASSAR — LMS LKPD DIGITAL (KELAS 8 SEMESTER 2)
   Shared State, Progress, Notes Feed, To-Do List, Theme, Modal & Export
   ========================================================================== */

const LKPD_KEYS = {
  auth: 'lkpd_k8_s2_auth',
  config: 'lkpd_k8_s2_course_config',
  identity: 'lkpd_k8_s2_identity',
  meta: 'lkpd_k8_s2_meta',
  feed: 'lkpd_k8_s2_feed',
  todos: 'lkpd_k8_s2_todos',
  p1_lkpd1: 'lkpd_k8_s2_p1_lkpd1',
  p1_lkpd2: 'lkpd_k8_s2_p1_lkpd2',
  p1_tes: 'lkpd_k8_s2_p1_tes',
};

function buildDefaultCourseConfig() {
  const meetings = [
    {
      num: 1,
      title: 'Kecerdasan Artifisial (AI)',
      shortLabel: 'AI Dasar',
      desc: 'Pengertian, sejarah singkat (Alan Turing & John McCarthy), perbedaan AI vs manusia, serta cara kerja AI.',
      status: 'active',
      folders: [
        {
          id: 'p1_f_materi',
          name: 'Materi Bacaan: Pengertian, Sejarah, & Cara Kerja AI',
          category: 'materi',
          color: 'blue',
          desc: 'Pelajari 5 halaman materi buku di bagian bawah halaman ini (klik gambar untuk memperbesar).',
          pathLabel: 'PERTEMUAN 1/Materi/',
          href: '',
          btnLabel: 'Buka Materi →',
          progressKey: 'materi',
          status: 'active',
          createdAt: 1735500001000
        },
        {
          id: 'p1_f_lkpd1',
          name: 'LKPD 1: Detektif AI — Temukan AI di sekitarmu!',
          category: 'lkpd',
          color: 'purple',
          desc: 'Urutkan sejarah AI (1–3), selidiki 3 contoh aplikasi AI, dan tulis definisi AI dengan bahasamu sendiri.',
          pathLabel: 'PERTEMUAN 1/LKPD/LKPD 1 - Detektif AI/',
          href: 'LKPD/LKPD%201%20-%20Detektif%20AI/index.html',
          btnLabel: 'Buka LKPD 1 →',
          progressKey: 'lkpd1',
          status: 'active',
          createdAt: 1735500002000
        },
        {
          id: 'p1_f_lkpd2',
          name: 'LKPD 2 (Aktivitas 3.1): AI, Manusia, atau Keduanya?',
          category: 'lkpd',
          color: 'orange',
          desc: 'Beri tanda centang (✓) dan alasan, jawab refleksi keterbatasan AI, lalu rancang alur kerja AI.',
          pathLabel: 'PERTEMUAN 1/LKPD/LKPD 2 - AI, Manusia, atau Keduanya/',
          href: 'LKPD/LKPD%202%20-%20AI,%20Manusia,%20atau%20Keduanya/index.html',
          btnLabel: 'Buka LKPD 2 →',
          progressKey: 'lkpd2',
          status: 'active',
          createdAt: 1735500003000
        },
        {
          id: 'p1_f_asesmen',
          name: 'Evaluasi: Tes Formatif',
          category: 'asesmen',
          color: 'navy',
          desc: '8 soal pilihan ganda dengan penilaian & pembahasan otomatis, ditambah 2 soal uraian.',
          pathLabel: 'PERTEMUAN 1/LKPD/Tes Formatif/',
          href: 'LKPD/Tes%20Formatif/index.html',
          btnLabel: 'Mulai Tes →',
          progressKey: 'tes',
          status: 'active',
          createdAt: 1735500004000
        }
      ],
      materials: [
        { id: 'p1_m1', folderId: 'p1_f_materi', title: '1. Pengertian & Sejarah Singkat Kecerdasan Artifisial', type: 'image', url: 'WhatsApp Image 2026-12-26 at 21.55.58.jpeg', content: '' },
        { id: 'p1_m2', folderId: 'p1_f_materi', title: '2. Perkembangan Kecerdasan Artifisial', type: 'image', url: 'WhatsApp Image 2026-12-26 at 21.55.58 (1).jpeg', content: '' },
        { id: 'p1_m3', folderId: 'p1_f_materi', title: '3. Perbedaan AI dan Manusia (Tabel 3.1)', type: 'image', url: 'WhatsApp Image 2026-12-26 at 21.55.59.jpeg', content: '' },
        { id: 'p1_m4', folderId: 'p1_f_materi', title: '4. Cara Kerja Kecerdasan Artifisial', type: 'image', url: 'WhatsApp Image 2026-12-26 at 21.55.59 (1).jpeg', content: '' },
        { id: 'p1_m5', folderId: 'p1_f_materi', title: 'Aktivitas 3.1 — Sumber Buku', type: 'image', url: 'WhatsApp Image 2026-12-26 at 21.55.59 (2).jpeg', content: '' }
      ]
    }
  ];
  for (let i = 2; i <= 14; i++) {
    meetings.push({
      num: i,
      title: `Materi Pertemuan ${i}`,
      shortLabel: 'Segera',
      desc: 'Folder pertemuan & subfolder LKPD siap ditambahkan materi baru oleh guru.',
      status: 'upcoming',
      folders: [],
      materials: []
    });
  }
  return {
    courseTitle: 'LKPD Digital • Kelas 8 Semester 2',
    semesterInfo: 'Junior Programming • Angkatan 2025',
    totalMeetings: 14,
    meetings
  };
}

const AUTH_ACCOUNTS = [
  { role: 'siswa', username: '123456', password: '123456', displayName: 'SISWA • 123456', roleLabel: 'Siswa' },
  { role: 'pegawai', username: '26000054', password: '@Arya571158', displayName: 'MUH ARYA KUSUMA WARDANA', roleLabel: 'Pegawai' }
];

const TES_KEYS = { 1: 'b', 2: 'c', 3: 'a', 4: 'c', 5: 'b', 6: 'd', 7: 'a', 8: 'b' };

const DEFAULT_FEED = [
  {
    id: 'f1',
    author: 'GURU INFORMATIKA',
    color: '#d95a63',
    initials: 'GI',
    text: 'Selamat datang di Semester 2! Kerjakan LKPD 1 dan LKPD 2 secara berkelompok, lalu lanjutkan Tes Formatif secara mandiri.',
    likes: 12,
    liked: false,
    time: 'Pertemuan 1'
  },
  {
    id: 'f2',
    author: 'TIPS BELAJAR',
    color: '#484d7a',
    initials: 'TB',
    text: 'Baca dulu 5 foto materi buku di menu Pertemuan 1 agar lebih mudah mengurutkan sejarah AI dan mengisi Tabel 3.1.',
    likes: 8,
    liked: false,
    time: 'Info Modul'
  },
  {
    id: 'f3',
    author: 'SMP TELKOM MAKASSAR',
    color: '#2ea44f',
    initials: 'TS',
    text: 'Jangan lupa isi nama Kelompok & Kelas di pojok kanan atas supaya otomatis muncul di seluruh lembar LKPD dan hasil cetak PDF.',
    likes: 15,
    liked: false,
    time: 'Pengumuman'
  },
  {
    id: 'f4',
    author: 'MOTIVASI HARI INI',
    color: '#7c5cbf',
    initials: 'MH',
    text: 'AI membantu manusia bekerja lebih cepat, tetapi nilai moral, empati, dan kreativitas tetap ada di tangan manusia. Semangat belajar!',
    likes: 9,
    liked: false,
    time: 'Hari ini'
  }
];

window.LKPD = {
  keys: LKPD_KEYS,

  read(key, fallback = {}) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  },

  write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      this.flashSave();
      window.dispatchEvent(new CustomEvent('lkpd:updated'));
      return true;
    } catch {
      return false;
    }
  },

  remove(key) {
    try {
      localStorage.removeItem(key);
      window.dispatchEvent(new CustomEvent('lkpd:updated'));
    } catch {}
  },

  /* Authentication (Client-side session via localStorage) */
  getSession() {
    try {
      const raw = localStorage.getItem(LKPD_KEYS.auth);
      if (!raw) return null;
      const s = JSON.parse(raw);
      return s && s.username && s.role ? s : null;
    } catch {
      return null;
    }
  },

  login(role, username, password) {
    const u = String(username || '').trim();
    const p = String(password || '');
    if (!u || !p) {
      return { ok: false, message: 'Harap isi username dan kata sandi terlebih dahulu.' };
    }
    const matchUser = AUTH_ACCOUNTS.find((a) => a.username === u);
    if (!matchUser) {
      return { ok: false, message: 'Username / NIS / NIP tidak terdaftar.' };
    }
    if (matchUser.role !== role) {
      return {
        ok: false,
        message: `Akun "${u}" terdaftar sebagai ${matchUser.roleLabel}. Silakan pilih tab "${matchUser.roleLabel}".`
      };
    }
    if (matchUser.password !== p) {
      return { ok: false, message: 'Kata sandi yang Anda masukkan salah.' };
    }
    const session = {
      role: matchUser.role,
      roleLabel: matchUser.roleLabel,
      username: matchUser.username,
      displayName: matchUser.displayName,
      loggedInAt: new Date().toISOString()
    };
    localStorage.setItem(LKPD_KEYS.auth, JSON.stringify(session));
    window.dispatchEvent(new CustomEvent('lkpd:updated'));
    return { ok: true, session };
  },

  logout(base = '') {
    try { localStorage.removeItem(LKPD_KEYS.auth); } catch {}
    window.location.replace(`${base}login.html`);
  },

  getMeta() {
    const m = this.read(LKPD_KEYS.meta, {});
    return {
      mode: m.mode || 'light',
      done: Object.assign({ materi: false, lkpd1: false, lkpd2: false, tes: false }, m.done || {})
    };
  },

  setDone(itemKey, val) {
    const meta = this.getMeta();
    meta.done[itemKey] = Boolean(val);
    this.write(LKPD_KEYS.meta, meta);
    return meta.done[itemKey];
  },

  toggleDone(itemKey) {
    const meta = this.getMeta();
    meta.done[itemKey] = !meta.done[itemKey];
    this.write(LKPD_KEYS.meta, meta);
    return meta.done[itemKey];
  },

  applyThemeMode() {
    const meta = this.getMeta();
    document.documentElement.setAttribute('data-mode', meta.mode === 'dark' ? 'dark' : 'light');
  },

  toggleThemeMode() {
    const meta = this.getMeta();
    meta.mode = meta.mode === 'dark' ? 'light' : 'dark';
    this.write(LKPD_KEYS.meta, meta);
    this.applyThemeMode();
    return meta.mode;
  },

  getIdentity() {
    const id = this.read(LKPD_KEYS.identity, {});
    return { kelompok: id.kelompok || '', kelas: id.kelas || '', anggota: id.anggota || '' };
  },

  setIdentityField(field, value) {
    const cur = this.getIdentity();
    cur[field] = value;
    this.write(LKPD_KEYS.identity, cur);
  },

  getInitials(name) {
    const clean = (name || '').trim();
    if (!clean) return 'TS';
    const parts = clean.split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  },

  /* Dynamic Course Configuration (Managed by Pegawai in admin.html) */
  getCourseConfig() {
    const saved = this.read(LKPD_KEYS.config, null);
    if (!saved || !Array.isArray(saved.meetings) || !saved.meetings.length) {
      return buildDefaultCourseConfig();
    }
    return saved;
  },

  saveCourseConfig(cfg) {
    if (!cfg || !Array.isArray(cfg.meetings)) return false;
    cfg.totalMeetings = cfg.meetings.length;
    return this.write(LKPD_KEYS.config, cfg);
  },

  resetCourseConfig() {
    const def = buildDefaultCourseConfig();
    this.write(LKPD_KEYS.config, def);
    return def;
  },

  getMeeting(num) {
    const cfg = this.getCourseConfig();
    return cfg.meetings.find((m) => Number(m.num) === Number(num)) || null;
  },

  setMeetingCount(count) {
    const n = Math.max(1, Math.min(24, Math.floor(Number(count) || 1)));
    const cfg = this.getCourseConfig();
    if (n > cfg.meetings.length) {
      for (let i = cfg.meetings.length + 1; i <= n; i++) {
        cfg.meetings.push({
          num: i,
          title: `Materi Pertemuan ${i}`,
          shortLabel: 'Segera',
          desc: 'Pertemuan baru siap diisi materi dan aktivitas oleh guru.',
          status: 'upcoming',
          folders: [],
          materials: []
        });
      }
    } else if (n < cfg.meetings.length) {
      cfg.meetings = cfg.meetings.slice(0, n);
    }
    cfg.totalMeetings = cfg.meetings.length;
    this.saveCourseConfig(cfg);
    return cfg;
  },

  updateMeeting(num, patch) {
    const cfg = this.getCourseConfig();
    const idx = cfg.meetings.findIndex((m) => Number(m.num) === Number(num));
    if (idx === -1) return false;
    cfg.meetings[idx] = Object.assign({}, cfg.meetings[idx], patch);
    return this.saveCourseConfig(cfg);
  },

  /* Folder CRUD inside each meeting (Materi, LKPD, Asesmen, Lainnya) */
  getFolderMeta(category, colorOverride = '') {
    const colors = {
      blue: { bg: '#484d7a', grad: 'linear-gradient(90deg,#3c4068,#52588c)', badge: 'badge-upcoming', badgeStyle: '' },
      purple: { bg: '#7c3aed', grad: 'linear-gradient(90deg,#5b21b6,#7c3aed)', badge: 'badge-purple', badgeStyle: '' },
      orange: { bg: '#c2410c', grad: 'linear-gradient(90deg,#9a3412,#d97706)', badge: 'badge-orange', badgeStyle: '' },
      navy: { bg: '#1e4976', grad: 'linear-gradient(90deg,#133152,#2563eb)', badge: 'badge-navy', badgeStyle: '' }
    };
    const defaultColor = { materi: 'blue', lkpd: 'purple', asesmen: 'navy', lainnya: 'blue' };
    const colorKey = colors[colorOverride] ? colorOverride : (defaultColor[category] || 'blue');
    const c = colors[colorKey];

    const map = {
      materi: {
        label: 'Materi',
        badgeClass: 'sf-materi',
        icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>'
      },
      lkpd: {
        label: 'LKPD',
        badgeClass: 'sf-lkpd',
        icon: colorKey === 'purple'
          ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>'
          : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>'
      },
      asesmen: {
        label: 'Asesmen',
        badgeClass: 'sf-asesmen',
        icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="15" x2="15" y2="15"/></svg>'
      },
      lainnya: {
        label: 'Lainnya',
        badgeClass: 'sf-lainnya',
        icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>'
      }
    };
    const base = map[category] || map.lainnya;
    return Object.assign({}, base, {
      colorKey,
      bg: c.bg,
      grad: c.grad,
      lessonBadge: c.badge
    });
  },

  getFolders(meetingNum) {
    const m = this.getMeeting(meetingNum);
    return (m && Array.isArray(m.folders)) ? m.folders : [];
  },

  addFolder(meetingNum, folder) {
    const cfg = this.getCourseConfig();
    const m = cfg.meetings.find((x) => Number(x.num) === Number(meetingNum));
    if (!m) return null;
    if (!Array.isArray(m.folders)) m.folders = [];
    const name = String(folder.name || '').trim();
    if (!name) return null;
    const cat = ['materi', 'lkpd', 'asesmen', 'lainnya'].includes(folder.category) ? folder.category : 'lainnya';
    const defColor = { materi: 'blue', lkpd: 'purple', asesmen: 'navy', lainnya: 'blue' }[cat];
    const color = ['blue', 'purple', 'orange', 'navy'].includes(folder.color) ? folder.color : defColor;
    const rec = {
      id: folder.id || `fld_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      name,
      category: cat,
      color,
      desc: String(folder.desc || '').trim(),
      pathLabel: String(folder.pathLabel || '').trim(),
      href: String(folder.href || '').trim(),
      btnLabel: String(folder.btnLabel || '').trim(),
      progressKey: String(folder.progressKey || '').trim(),
      status: folder.status === 'hidden' ? 'hidden' : 'active',
      createdAt: Date.now()
    };
    m.folders.push(rec);
    this.saveCourseConfig(cfg);
    return rec;
  },

  moveFolder(meetingNum, folderId, direction) {
    const cfg = this.getCourseConfig();
    const m = cfg.meetings.find((x) => Number(x.num) === Number(meetingNum));
    if (!m || !Array.isArray(m.folders)) return false;
    const idx = m.folders.findIndex((f) => f.id === folderId);
    const next = idx + (direction < 0 ? -1 : 1);
    if (idx === -1 || next < 0 || next >= m.folders.length) return false;
    const tmp = m.folders[idx];
    m.folders[idx] = m.folders[next];
    m.folders[next] = tmp;
    return this.saveCourseConfig(cfg);
  },

  getFolderHref(meetingNum, folderId, base = '') {
    return `${base}folder.html?p=${Number(meetingNum)}&f=${encodeURIComponent(folderId)}`;
  },

  renderMeetingLessonCards(meetingNum, listContainerId, materialsContainerId = '', base = '') {
    const host = document.getElementById(listContainerId);
    if (!host) return;
    const m = this.getMeeting(meetingNum);
    const folders = (m && Array.isArray(m.folders)) ? m.folders.filter((f) => f.status !== 'hidden') : [];
    const mats = (m && Array.isArray(m.materials)) ? m.materials : [];
    const p = this.getP1Progress();
    const doneMap = this.getMeta().done || {};
    const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const escAttr = (s) => esc(s).replace(/"/g, '&quot;').replace(/'/g, '&#39;');

    if (!folders.length) {
      host.innerHTML = `<div class="empty-state" style="padding:32px 20px;"><h2>Belum Ada Aktivitas</h2><p>Guru belum menambahkan folder aktivitas (Materi, LKPD, atau Asesmen) pada Pertemuan ${meetingNum}.</p></div>`;
      return;
    }

    const session = this.getSession();
    const isPegawai = Boolean(session && session.role === 'pegawai');

    host.innerHTML = folders.map((f, idx) => {
      const meta = this.getFolderMeta(f.category, f.color);
      const fMatsAll = mats.filter((x) => x.folderId === f.id);
      const fMatsVis = fMatsAll.filter((x) => !x.hidden);
      const hiddenCount = fMatsAll.length - fMatsVis.length;
      const itemCount = isPegawai ? fMatsAll.length : fMatsVis.length;
      const countLabel = isPegawai && hiddenCount > 0
        ? `${fMatsVis.length} tampil • ${hiddenCount} sembunyi`
        : `${itemCount} file`;
      const numLabel = `${idx + 1}.`;
      const isInternalFolder = !f.href || f.href === '#materi';
      const folderUrl = isInternalFolder ? this.getFolderHref(meetingNum, f.id, base) : f.href;
      const isExternal = !isInternalFolder && /^https?:\/\//i.test(f.href);
      const pathTxt = (f.pathLabel && !f.pathLabel.includes('WhatsApp Image'))
        ? f.pathLabel
        : `PERTEMUAN ${meetingNum}/${meta.label}/${f.name}/ (${countLabel})`;
      const defaultBtn = f.category === 'materi' ? 'Buka Materi →' : f.category === 'asesmen' ? 'Mulai →' : 'Buka Folder →';
      const rawBtn = (f.btnLabel || defaultBtn).replace(/\s*↓\s*$/, ' →');
      const btnText = isInternalFolder && rawBtn === 'Lihat Materi →' ? 'Buka Materi →' : rawBtn;

      // Status / Progress badge
      let badgeHtml = '';
      let actionHtml = '';

      if (f.progressKey === 'materi') {
        badgeHtml = `<span class="badge ${p.materiDone ? 'badge-active' : 'badge-upcoming'}">${p.materiDone ? '✓ Sudah dibaca' : countLabel}</span>`;
        actionHtml = `
          <a href="${escAttr(folderUrl)}" class="btn btn-sm btn-primary" style="background:${meta.bg}; border-color:${meta.bg};">${esc(btnText)}</a>
          <button type="button" class="btn btn-sm ${p.materiDone ? 'btn-success' : 'btn-soft'}" data-toggle-done="materi">${p.materiDone ? '✓ Sudah Dibaca' : '○ Tandai Dibaca'}</button>
        `;
      } else if (f.progressKey === 'lkpd1' || f.progressKey === 'lkpd2' || f.progressKey === 'tes') {
        const pct = p[f.progressKey];
        const isDone = p.status[f.progressKey] === 'done';
        const badgeText = f.progressKey === 'tes' && p.tesChecked
          ? `Skor ${p.tesScore}/8 • ${pct}%`
          : (isDone ? '✓ Selesai' : `${pct}%`);
        badgeHtml = `<span class="badge ${meta.lessonBadge}">${badgeText}</span>`;
        actionHtml = `
          <div class="progress-bar"><div class="progress-fill" style="width:${pct}%; background:${meta.grad};"></div></div>
          <a href="${escAttr(folderUrl)}" class="btn btn-sm btn-primary" style="background:${meta.bg}; border-color:${meta.bg};">${esc(btnText)}</a>
        `;
      } else {
        const customDone = Boolean(doneMap[f.id]);
        badgeHtml = `<span class="badge ${customDone ? 'badge-active' : meta.lessonBadge}">${customDone ? '✓ Selesai' : `${itemCount} item`}</span>`;
        actionHtml = `
          <a href="${escAttr(folderUrl)}" ${isExternal ? 'target="_blank" rel="noopener noreferrer"' : ''} class="btn btn-sm btn-primary" style="background:${meta.bg}; border-color:${meta.bg};">${esc(btnText)}</a>
          <button type="button" class="btn btn-sm ${customDone ? 'btn-success' : 'btn-soft'}" data-toggle-done="${escAttr(f.id)}">${customDone ? '✓ Selesai' : '○ Tandai Selesai'}</button>
        `;
      }

      return `
        <div class="lesson-card">
          <div class="lesson-index" style="background:${meta.bg};">${meta.icon}</div>
          <div class="lesson-info">
            <div class="lesson-info-top">
              <h3>${numLabel} ${esc(f.name)}</h3>
              ${badgeHtml}
            </div>
            <p>${esc(f.desc || `Kumpulan konten untuk folder ${f.name}.`)}</p>
            <span class="lesson-path">${esc(pathTxt)}</span>
          </div>
          <div class="lesson-action">${actionHtml}</div>
        </div>
      `;
    }).join('');

    host.querySelectorAll('[data-toggle-done]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.toggleDone;
        const nowDone = this.toggleDone(key);
        this.toast(nowDone ? 'Ditandai selesai!' : 'Status diubah menjadi belum selesai.');
      });
    });
  },

  updateFolder(meetingNum, folderId, patch) {
    const cfg = this.getCourseConfig();
    const m = cfg.meetings.find((x) => Number(x.num) === Number(meetingNum));
    if (!m || !Array.isArray(m.folders)) return false;
    const idx = m.folders.findIndex((f) => f.id === folderId);
    if (idx === -1) return false;
    const cleanPatch = Object.assign({}, patch);
    if (cleanPatch.name !== undefined) {
      cleanPatch.name = String(cleanPatch.name).trim();
      if (!cleanPatch.name) return false;
    }
    m.folders[idx] = Object.assign({}, m.folders[idx], cleanPatch);
    return this.saveCourseConfig(cfg);
  },

  deleteFolder(meetingNum, folderId) {
    const cfg = this.getCourseConfig();
    const m = cfg.meetings.find((x) => Number(x.num) === Number(meetingNum));
    if (!m || !Array.isArray(m.folders)) return false;
    m.folders = m.folders.filter((f) => f.id !== folderId);
    // Keep materials intact by unlinking them to top-level / umum
    if (Array.isArray(m.materials)) {
      m.materials.forEach((mat) => {
        if (mat.folderId === folderId) mat.folderId = '';
      });
    }
    return this.saveCourseConfig(cfg);
  },

  addMaterial(meetingNum, mat) {
    const cfg = this.getCourseConfig();
    const m = cfg.meetings.find((x) => Number(x.num) === Number(meetingNum));
    if (!m) return false;
    if (!Array.isArray(m.materials)) m.materials = [];
    const rec = {
      id: mat.id || `m_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      folderId: String(mat.folderId || '').trim(),
      title: String(mat.title || 'Materi Baru').trim(),
      type: mat.type || 'text',
      url: String(mat.url || '').trim(),
      content: String(mat.content || '').trim(),
      hidden: Boolean(mat.hidden)
    };
    if (mat.fileId) rec.fileId = mat.fileId;
    if (mat.fileName) rec.fileName = String(mat.fileName);
    if (mat.fileMime) rec.fileMime = String(mat.fileMime);
    if (mat.fileSize) rec.fileSize = Number(mat.fileSize) || 0;
    m.materials.push(rec);
    return this.saveCourseConfig(cfg);
  },

  isMaterialVisible(mat) {
    return Boolean(mat && !mat.hidden);
  },

  toggleMaterialVisibility(meetingNum, materialId) {
    const cfg = this.getCourseConfig();
    const m = cfg.meetings.find((x) => Number(x.num) === Number(meetingNum));
    if (!m || !Array.isArray(m.materials)) return null;
    const target = m.materials.find((item) => item.id === materialId);
    if (!target) return null;
    target.hidden = !target.hidden;
    this.saveCourseConfig(cfg);
    return target.hidden;
  },

  setFolderItemsVisibility(meetingNum, folderFilter, hidden) {
    const cfg = this.getCourseConfig();
    const m = cfg.meetings.find((x) => Number(x.num) === Number(meetingNum));
    if (!m || !Array.isArray(m.materials)) return 0;
    const folderIds = new Set(((m.folders) || []).map((f) => f.id));
    let changed = 0;
    m.materials.forEach((item) => {
      const match = folderFilter === 'all'
        ? true
        : folderFilter === '__unfiled__'
          ? (!item.folderId || !folderIds.has(item.folderId))
          : item.folderId === folderFilter;
      if (match && Boolean(item.hidden) !== Boolean(hidden)) {
        item.hidden = Boolean(hidden);
        changed++;
      }
    });
    if (changed > 0) this.saveCourseConfig(cfg);
    return changed;
  },

  deleteMaterial(meetingNum, materialId) {
    const cfg = this.getCourseConfig();
    const m = cfg.meetings.find((x) => Number(x.num) === Number(meetingNum));
    if (!m || !Array.isArray(m.materials)) return false;
    const target = m.materials.find((item) => item.id === materialId);
    if (target && target.fileId && this.files && this.files.delete) {
      this.files.delete(target.fileId).catch(() => {});
    }
    m.materials = m.materials.filter((item) => item.id !== materialId);
    return this.saveCourseConfig(cfg);
  },

  /* IndexedDB File Store (Supports PDF, Video, Audio, DOCX, PPTX, TXT, etc.) */
  files: {
    _dbName: 'lkpd_k8_s2_files_db',
    _store: 'files',
    _open() {
      return new Promise((resolve, reject) => {
        if (typeof indexedDB === 'undefined') return reject(new Error('IndexedDB tidak tersedia di browser ini.'));
        const req = indexedDB.open(this._dbName, 1);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains(this._store)) {
            db.createObjectStore(this._store, { keyPath: 'id' });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error || new Error('Gagal membuka database file.'));
      });
    },
    async save(id, blob, meta = {}) {
      const db = await this._open();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(this._store, 'readwrite');
        tx.objectStore(this._store).put({
          id,
          name: meta.name || blob.name || 'file',
          mime: meta.mime || blob.type || 'application/octet-stream',
          size: meta.size || blob.size || 0,
          blob,
          createdAt: Date.now()
        });
        tx.oncomplete = () => { db.close(); resolve(id); };
        tx.onerror = () => { db.close(); reject(tx.error || new Error('Gagal menyimpan file.')); };
      });
    },
    async get(id) {
      const db = await this._open();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(this._store, 'readonly');
        const req = tx.objectStore(this._store).get(id);
        req.onsuccess = () => { db.close(); resolve(req.result || null); };
        req.onerror = () => { db.close(); reject(req.error); };
      });
    },
    async delete(id) {
      const db = await this._open();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(this._store, 'readwrite');
        tx.objectStore(this._store).delete(id);
        tx.oncomplete = () => { db.close(); resolve(); };
        tx.onerror = () => { db.close(); reject(tx.error); };
      });
    },
    formatBytes(bytes) {
      const n = Number(bytes) || 0;
      if (!n) return '';
      if (n < 1024) return `${n} B`;
      if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
      return `${(n / (1024 * 1024)).toFixed(2)} MB`;
    },
    getExt(name) {
      const parts = String(name || '').split('?')[0].split('.');
      return parts.length > 1 ? parts.pop().toUpperCase().slice(0, 5) : 'FILE';
    },
    detectKind(mime, name) {
      const m = String(mime || '').toLowerCase();
      const ext = this.getExt(name).toLowerCase();
      if (m === 'application/pdf' || ext === 'pdf') return 'pdf';
      if (ext === 'pptx' || m.includes('presentationml')) return 'pptx';
      if (ext === 'ppt' || m === 'application/vnd.ms-powerpoint') return 'ppt';
      if (ext === 'docx' || m.includes('wordprocessingml')) return 'docx';
      if (ext === 'doc' || m === 'application/msword') return 'doc';
      if (ext === 'xlsx' || m.includes('spreadsheetml')) return 'xlsx';
      if (ext === 'xls' || m === 'application/vnd.ms-excel') return 'xls';
      if (ext === 'csv' || m === 'text/csv') return 'csv';
      if (ext === 'md' || ext === 'markdown') return 'md';
      if (ext === 'html' || ext === 'htm' || m === 'text/html') return 'html';
      if (ext === 'json' || m === 'application/json') return 'json';
      if (ext === 'zip' || m === 'application/zip') return 'zip';
      if (m.startsWith('image/') || ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg', 'bmp'].includes(ext)) return 'image';
      if (m.startsWith('video/') || ['mp4', 'webm', 'mov', 'ogv'].includes(ext)) return 'video';
      if (m.startsWith('audio/') || ['mp3', 'wav', 'ogg', 'm4a', 'aac'].includes(ext)) return 'audio';
      if (m.startsWith('text/') || ['txt', 'css', 'js', 'py', 'xml', 'sql'].includes(ext)) return 'text';
      return 'download';
    },
    badgeClass(kind) {
      if (kind === 'pdf') return 'ft-pdf';
      if (kind === 'pptx' || kind === 'ppt') return 'ft-ppt';
      if (kind === 'docx' || kind === 'doc') return 'ft-word';
      if (kind === 'xlsx' || kind === 'xls' || kind === 'csv') return 'ft-xls';
      if (kind === 'image') return 'ft-img';
      if (kind === 'video') return 'ft-vid';
      if (kind === 'audio') return 'ft-aud';
      if (kind === 'text' || kind === 'md' || kind === 'html' || kind === 'json') return 'ft-txt';
      return 'ft-doc';
    },
    canInlinePreview(kind) {
      return ['pdf', 'pptx', 'docx', 'xlsx', 'csv', 'md', 'html', 'json', 'zip', 'image', 'video', 'audio', 'text'].includes(kind);
    }
  },

  ensureDocViewer(base = '') {
    if (window.DocViewer) return Promise.resolve(window.DocViewer);
    return new Promise((resolve) => {
      const existing = document.querySelector('script[data-doc-viewer]');
      if (existing) {
        existing.addEventListener('load', () => resolve(window.DocViewer || null));
        existing.addEventListener('error', () => resolve(null));
        setTimeout(() => resolve(window.DocViewer || null), 2500);
        return;
      }
      const s = document.createElement('script');
      const b = base || (document.body && document.body.dataset.base) || '';
      s.src = `${b}assets/doc-viewer.js`;
      s.setAttribute('data-doc-viewer', '1');
      s.onload = () => resolve(window.DocViewer || null);
      s.onerror = () => resolve(null);
      document.head.appendChild(s);
    });
  },

  _ensurePreviewModal() {
    let modal = document.getElementById('filePreviewModal');
    if (modal) return modal;
    modal = document.createElement('div');
    modal.id = 'filePreviewModal';
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-dialog file-preview-dialog" role="dialog" aria-modal="true">
        <div class="modal-head">
          <div class="fp-head-meta">
            <span class="file-type-chip" id="fpTypeChip">FILE</span>
            <div style="min-width:0;">
              <h3 id="fpTitle" style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">Preview</h3>
              <span id="fpSub" style="font-size:11.5px; color:var(--ink-muted);"></span>
            </div>
          </div>
          <div class="fp-head-actions">
            <button type="button" class="btn btn-sm" id="fpFull" style="display:none;">Layar Penuh</button>
            <a id="fpOpenTab" href="#" target="_blank" rel="noopener noreferrer" class="btn btn-sm" style="display:none;">Buka Tab Baru</a>
            <a id="fpDownload" href="#" download class="btn btn-sm btn-soft">Unduh</a>
            <button type="button" class="btn btn-sm btn-primary" id="fpClose">✕ Tutup</button>
          </div>
        </div>
        <div class="fp-mode-bar" id="fpModeBar" style="display:none;"></div>
        <div class="modal-body fp-body" id="fpBody"></div>
      </div>
    `;
    document.body.appendChild(modal);
    modal._blobUrls = [];
    const revokeAll = () => {
      if (Array.isArray(modal._blobUrls)) {
        modal._blobUrls.forEach((u) => { try { URL.revokeObjectURL(u); } catch {} });
      }
      modal._blobUrls = [];
    };
    const close = () => {
      modal.classList.remove('open');
      document.getElementById('fpBody').innerHTML = '';
      document.getElementById('fpModeBar').style.display = 'none';
      revokeAll();
    };
    modal._close = close;
    modal._revokeAll = revokeAll;
    modal._regUrl = (u) => { if (u) modal._blobUrls.push(u); };
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    document.getElementById('fpClose').addEventListener('click', close);
    document.getElementById('fpFull').addEventListener('click', () => {
      const dlg = modal.querySelector('.file-preview-dialog');
      if (dlg && dlg.requestFullscreen) dlg.requestFullscreen().catch(() => {});
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('open')) close(); });
    return modal;
  },

  buildLinkEmbedInfo(rawUrl) {
    let url = String(rawUrl || '').trim();
    if (!url) return { type: 'invalid', badge: 'LINK', label: 'Tautan', embedUrl: '', originalUrl: '' };

    // Auto-extract src URL if teacher pastes full <iframe> embed code (e.g., from Canva Embed)
    const iframeMatch = url.match(/<iframe[^>]+src=["']([^"']+)["']/i);
    if (iframeMatch && iframeMatch[1]) {
      url = iframeMatch[1].trim().replace(/&amp;/g, '&');
    }

    const normalized = /^(https?:\/\/|mailto:|\/)/i.test(url) ? url : `https://${url}`;

    // 1. YouTube (watch, youtu.be, shorts, embed, live)
    let m = normalized.match(/(?:youtube\.com\/(?:watch\?.*?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/i);
    if (m && m[1]) {
      return {
        type: 'youtube',
        badge: 'VIDEO',
        badgeClass: 'ft-pdf',
        label: 'Video YouTube',
        embedUrl: `https://www.youtube.com/embed/${m[1]}?rel=0`,
        originalUrl: normalized
      };
    }

    // 2. Vimeo
    m = normalized.match(/vimeo\.com\/(?:video\/)?(\d+)/i);
    if (m && m[1]) {
      return {
        type: 'vimeo',
        badge: 'VIDEO',
        badgeClass: 'ft-vid',
        label: 'Video Vimeo',
        embedUrl: `https://player.vimeo.com/video/${m[1]}`,
        originalUrl: normalized
      };
    }

    // 3. Google Drive file preview
    m = normalized.match(/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/i) ||
        normalized.match(/drive\.google\.com\/open\?.*?id=([A-Za-z0-9_-]+)/i);
    if (m && m[1]) {
      return {
        type: 'gdrive',
        badge: 'DRIVE',
        badgeClass: 'ft-xls',
        label: 'Google Drive Preview',
        embedUrl: `https://drive.google.com/file/d/${m[1]}/preview`,
        originalUrl: normalized
      };
    }

    // 4. Google Docs / Slides / Sheets
    m = normalized.match(/docs\.google\.com\/(document|presentation|spreadsheets)\/d\/([A-Za-z0-9_-]+)/i);
    if (m && m[1] && m[2]) {
      const kindMap = {
        document: { badge: 'DOCS', cls: 'ft-word', label: 'Google Docs', suffix: 'preview' },
        presentation: { badge: 'SLIDE', cls: 'ft-ppt', label: 'Google Slides', suffix: 'embed?start=false&loop=false&delayms=5000' },
        spreadsheets: { badge: 'SHEET', cls: 'ft-xls', label: 'Google Sheets', suffix: 'preview' }
      };
      const km = kindMap[m[1].toLowerCase()];
      return {
        type: 'gdocs',
        badge: km.badge,
        badgeClass: km.cls,
        label: km.label,
        embedUrl: `https://docs.google.com/${m[1]}/d/${m[2]}/${km.suffix}`,
        originalUrl: normalized
      };
    }

    // 5. Canva Design
    m = normalized.match(/canva\.com\/design\/([A-Za-z0-9_-]+)/i);
    if (m && m[1]) {
      const hasEmbed = /[?&]embed/i.test(normalized);
      const cleanBase = normalized.split('#')[0].replace(/\/+$/, '');
      let embedUrl = cleanBase;
      if (!hasEmbed) {
        if (cleanBase.includes('?')) embedUrl = `${cleanBase}&embed`;
        else if (/\/view$/i.test(cleanBase)) embedUrl = `${cleanBase}?embed`;
        else embedUrl = `${cleanBase.replace(/\/edit$/i, '')}/view?embed`;
      }
      return {
        type: 'canva',
        badge: 'CANVA',
        badgeClass: 'ft-img',
        label: 'Desain Canva',
        embedUrl,
        originalUrl: normalized
      };
    }

    // 5b. Canva Published Website (*.my.canva.site) — Canva blocks iframe embedding on this domain
    if (/\.my\.canva\.site(\/|$)/i.test(normalized)) {
      return {
        type: 'canva-site',
        badge: 'CANVA',
        badgeClass: 'ft-img',
        label: 'Situs Canva',
        embedUrl: normalized,
        originalUrl: normalized
      };
    }

    // 6. Direct file URL (PDF, Office, image, video, audio, etc.)
    const cleanPath = normalized.split('?')[0].split('#')[0];
    const ext = this.files.getExt(cleanPath).toLowerCase();
    const directExts = ['pdf', 'pptx', 'ppt', 'docx', 'doc', 'xlsx', 'xls', 'csv', 'md', 'json', 'zip', 'png', 'jpg', 'jpeg', 'gif', 'webp', 'svg', 'bmp', 'mp4', 'webm', 'mov', 'mp3', 'wav', 'ogg', 'm4a', 'txt', 'py', 'js', 'css'];
    if (directExts.includes(ext)) {
      return {
        type: 'file',
        badge: ext.toUpperCase().slice(0, 5),
        badgeClass: this.files.badgeClass(this.files.detectKind('', cleanPath)),
        label: 'File Tautan',
        embedUrl: normalized,
        originalUrl: normalized
      };
    }

    // 7. General website
    return {
      type: 'web',
      badge: 'WEB',
      badgeClass: 'ft-doc',
      label: 'Tautan Web',
      embedUrl: normalized,
      originalUrl: normalized
    };
  },

  openLinkPreview(material) {
    const info = this.buildLinkEmbedInfo(material && material.url);
    if (info.type === 'invalid') {
      this.toast('URL tautan tidak valid.');
      return;
    }
    if (info.type === 'file') {
      this.openFilePreview({
        title: material.title || info.originalUrl,
        fileName: info.originalUrl.split('/').pop().split('?')[0] || material.title,
        url: info.originalUrl,
        content: material.content || ''
      });
      return;
    }

    const modal = this._ensurePreviewModal();
    const titleEl = document.getElementById('fpTitle');
    const subEl = document.getElementById('fpSub');
    const chipEl = document.getElementById('fpTypeChip');
    const bodyEl = document.getElementById('fpBody');
    const modeBar = document.getElementById('fpModeBar');
    const dlEl = document.getElementById('fpDownload');
    const tabEl = document.getElementById('fpOpenTab');
    const fullEl = document.getElementById('fpFull');
    const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const escAttr = (s) => esc(s).replace(/"/g, '&quot;');

    modal._revokeAll();
    titleEl.textContent = material.title || info.label;
    subEl.textContent = [info.label, material.content || info.originalUrl].filter(Boolean).join(' • ');
    chipEl.textContent = info.badge;
    chipEl.className = `file-type-chip ${info.badgeClass}`;
    dlEl.style.display = 'none';
    tabEl.style.display = 'inline-flex';
    tabEl.href = info.originalUrl;
    fullEl.style.display = 'inline-flex';

    modeBar.style.display = 'flex';
    if (info.type === 'canva-site') {
      modeBar.innerHTML = `
        <span class="badge" style="background:var(--warning-bg); color:var(--warning); border:1px solid var(--warning-border);">Situs Canva</span>
        <span class="fp-mode-note" style="margin-left:8px;">Domain <code>*.my.canva.site</code> diblokir dari iframe oleh Canva.</span>
      `;
      bodyEl.innerHTML = `
        <div class="fp-center">
          <div class="file-preview-fallback" style="max-width:560px; text-align:left;">
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:12px;">
              <span class="file-type-chip ft-img" style="font-size:13px; padding:7px 14px;">CANVA</span>
              <h4 style="margin:0; font-size:16px;">Situs Canva Tidak Mengizinkan Tampil di Dalam Frame</h4>
            </div>
            <p style="margin-bottom:12px;">
              Alamat <strong><code>*.my.canva.site</code></strong> mengirim kebijakan keamanan <code>X-Frame-Options</code> dari server Canva,
              sehingga browser otomatis menolak menampilkannya di dalam kotak preview.
            </p>
            <div style="background:var(--surface-alt); border:1px solid var(--border); border-radius:10px; padding:14px 16px; margin-bottom:16px; font-size:13px; color:var(--ink-secondary); line-height:1.65;">
              <strong style="color:var(--ink); display:block; margin-bottom:6px;">Solusi agar tampil langsung di sini (tanpa buka tab baru):</strong>
              <ol style="margin:0; padding-left:18px;">
                <li>Buka desainnya di <strong>Canva</strong> → klik <strong>Bagikan</strong> → <strong>Lainnya</strong> → <strong>Sematkan (Embed)</strong>.</li>
                <li>Salin <strong>kode semat HTML</strong> (<code>&lt;iframe ...&gt;</code>) atau link <code>https://www.canva.com/design/.../view?embed</code>.</li>
                <li>Tempel langsung di kolom URL pada <strong>Panel Manajemen → Input &amp; Kelola Materi</strong>.</li>
              </ol>
              <div style="margin-top:8px; font-size:12px; color:var(--ink-muted);">
                Alternatif offline: ekspor dari Canva sebagai <strong>PDF / PPTX</strong> lalu unggah lewat menu <em>File Dokumen</em>.
              </div>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:8px;">
              <button type="button" class="btn btn-sm btn-primary" id="btnCanvaPopup">Buka di Jendela Preview</button>
              <a href="${escAttr(info.originalUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">Buka Tab Baru</a>
            </div>
          </div>
        </div>
      `;
      const popBtn = document.getElementById('btnCanvaPopup');
      if (popBtn) {
        popBtn.addEventListener('click', () => {
          const w = Math.min(1100, window.screen.availWidth - 80);
          const h = Math.min(760, window.screen.availHeight - 80);
          const left = Math.round((window.screen.availWidth - w) / 2);
          const top = Math.round((window.screen.availHeight - h) / 2);
          window.open(info.originalUrl, 'canvaPreviewPopup', `width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes`);
        });
      }
      modal.classList.add('open');
      return;
    }

    modeBar.innerHTML = `
      <span class="badge badge-doing">${esc(info.label)}</span>
      <span class="fp-mode-note" style="margin-left:8px;">Jika situs tujuan menolak tampil di dalam frame, klik <strong>Buka Tab Baru</strong>.</span>
    `;

    bodyEl.innerHTML = `
      <iframe class="file-preview-frame" src="${escAttr(info.embedUrl)}"
        title="${escAttr(material.title || info.label)}"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowfullscreen
        referrerpolicy="no-referrer-when-downgrade"></iframe>
    `;
    modal.classList.add('open');
  },

  async openFilePreview(material, imgBase = '') {
    const modal = this._ensurePreviewModal();

    const titleEl = document.getElementById('fpTitle');
    const subEl = document.getElementById('fpSub');
    const chipEl = document.getElementById('fpTypeChip');
    const bodyEl = document.getElementById('fpBody');
    const modeBar = document.getElementById('fpModeBar');
    const dlEl = document.getElementById('fpDownload');
    const tabEl = document.getElementById('fpOpenTab');
    const fullEl = document.getElementById('fpFull');
    const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const escAttr = (s) => esc(s).replace(/"/g, '&quot;');

    const fileName = material.fileName || material.url || material.title || 'dokumen';
    const ext = this.files.getExt(fileName);
    const kind = this.files.detectKind(material.fileMime, fileName);

    titleEl.textContent = material.title || fileName;
    subEl.textContent = [fileName, this.files.formatBytes(material.fileSize), 'Buka langsung tanpa unduh'].filter(Boolean).join(' • ');
    chipEl.textContent = ext;
    chipEl.className = `file-type-chip ${this.files.badgeClass(kind)}`;
    bodyEl.innerHTML = '<div class="todo-empty" style="padding:36px;">Memuat pratinjau dokumen...</div>';
    modeBar.style.display = 'none';
    modeBar.innerHTML = '';
    tabEl.style.display = 'none';
    fullEl.style.display = 'none';
    dlEl.style.display = 'inline-flex';
    modal.classList.add('open');
    modal._revokeAll();

    let src = '';
    let blobObj = null;
    const isRemoteHttp = !material.fileId && /^https?:\/\//i.test(material.url || '');

    if (material.fileBlob) {
      blobObj = material.fileBlob;
      src = URL.createObjectURL(blobObj);
      modal._regUrl(src);
    } else if (material.fileId) {
      try {
        const rec = await this.files.get(material.fileId);
        if (!rec || !rec.blob) {
          bodyEl.innerHTML = '<div class="todo-empty" style="padding:36px;">File tidak ditemukan di penyimpanan browser perangkat ini. Minta guru mengunggah ulang atau gunakan URL/file lokal.</div>';
          dlEl.style.display = 'none';
          return;
        }
        blobObj = rec.blob;
        src = URL.createObjectURL(blobObj);
        modal._regUrl(src);
      } catch (err) {
        bodyEl.innerHTML = `<div class="todo-empty" style="padding:36px;">Gagal memuat file: ${esc(err.message)}</div>`;
        dlEl.style.display = 'none';
        return;
      }
    } else if (material.url) {
      const isAbs = /^(https?:|data:|\/|blob:)/i.test(material.url);
      src = isAbs ? material.url : `${imgBase}${encodeURI(material.url)}`;
    } else {
      bodyEl.innerHTML = '<div class="todo-empty" style="padding:36px;">Sumber file belum tersedia.</div>';
      dlEl.style.display = 'none';
      return;
    }

    dlEl.href = src;
    dlEl.download = material.fileName || material.title || 'file';
    tabEl.href = src;

    // Helper: set compact viewer mode tabs (for remote URLs or HTML/PDF)
    function setModeTabs(tabs, initialId) {
      modeBar.style.display = 'flex';
      modeBar.innerHTML = tabs.map((t) =>
        `<button type="button" class="fp-mode-btn ${t.id === initialId ? 'active' : ''}" data-mode-id="${t.id}">${esc(t.label)}</button>`
      ).join('') + '<span class="fp-mode-note">Tampil langsung di browser tanpa perlu mengunduh</span>';
      modeBar.querySelectorAll('.fp-mode-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          modeBar.querySelectorAll('.fp-mode-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          const found = tabs.find((x) => x.id === btn.dataset.modeId);
          if (found) found.render();
        });
      });
      const initTab = tabs.find((x) => x.id === initialId) || tabs[0];
      if (initTab) initTab.render();
    }

    const renderPdfNative = () => {
      const pdfUrl = src.includes('#') ? src : `${src}#toolbar=1&navpanes=0&view=FitH`;
      bodyEl.innerHTML = `
        <object class="file-preview-frame" data="${pdfUrl}" type="application/pdf" aria-label="${escAttr(material.title)}">
          <iframe class="file-preview-frame" src="${pdfUrl}" title="${escAttr(material.title)}">
            <div class="fp-center">
              <div class="file-preview-fallback">
                <span class="file-type-chip ft-pdf" style="font-size:15px; padding:8px 16px;">PDF</span>
                <h4>Browser ini tidak mendukung preview PDF tertanam</h4>
                <p>Klik <strong>Buka Tab Baru</strong> untuk membaca PDF langsung di tab browser tanpa mengunduh.</p>
              </div>
            </div>
          </iframe>
        </object>`;
    };

    const renderOfficeOnline = (url) => {
      const embed = `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(url)}`;
      bodyEl.innerHTML = `<iframe class="file-preview-frame" src="${embed}" title="${escAttr(material.title)}"></iframe>`;
    };

    const renderGoogleOnline = (url) => {
      const embed = `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(url)}`;
      bodyEl.innerHTML = `<iframe class="file-preview-frame" src="${embed}" title="${escAttr(material.title)}"></iframe>`;
    };

    async function getBuffer() {
      if (blobObj) return blobObj.arrayBuffer();
      const resp = await fetch(src);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      return resp.arrayBuffer();
    }

    async function getTextContent() {
      if (blobObj) return blobObj.text();
      const resp = await fetch(src);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      return resp.text();
    }

    // 1. PDF (Native inline viewer + Google Viewer tab if remote URL)
    if (kind === 'pdf') {
      tabEl.style.display = 'inline-flex';
      fullEl.style.display = 'inline-flex';
      if (isRemoteHttp) {
        setModeTabs([
          { id: 'native', label: 'Viewer PDF Bawaan', render: renderPdfNative },
          { id: 'google', label: 'Google Docs Viewer', render: () => renderGoogleOnline(src) }
        ], 'native');
      } else {
        renderPdfNative();
      }
      return;
    }

    // 2. Modern Office Docs: PPTX, DOCX, XLSX (Zero-dependency offline viewer!)
    if (kind === 'pptx' || kind === 'docx' || kind === 'xlsx') {
      if (kind !== 'pptx') fullEl.style.display = 'inline-flex';
      const dv = await this.ensureDocViewer();
      const renderLocalOffice = async () => {
        if (!dv) {
          bodyEl.innerHTML = '<div class="fp-center"><div class="file-preview-fallback"><h4>Modul viewer belum termuat</h4><p>Pastikan file <code>assets/doc-viewer.js</code> tersedia.</p></div></div>';
          return;
        }
        try {
          const buf = await getBuffer();
          if (kind === 'pptx') await dv.renderPptx(buf, bodyEl, modal._regUrl);
          else if (kind === 'docx') await dv.renderDocx(buf, bodyEl, modal._regUrl);
          else if (kind === 'xlsx') await dv.renderXlsx(buf, bodyEl);
        } catch (err) {
          bodyEl.innerHTML = `
            <div class="fp-center">
              <div class="file-preview-fallback">
                <span class="file-type-chip ${this.files.badgeClass(kind)}" style="font-size:15px; padding:8px 16px;">${esc(ext)}</span>
                <h4>Preview offline tidak dapat membaca file ini</h4>
                <p>${esc(err.message)}</p>
                ${isRemoteHttp ? '<p>Silakan pilih tab <strong>Office Web Viewer</strong> atau <strong>Google Viewer</strong> di atas.</p>' : '<p>Anda dapat mengunduh file atau menyimpannya ulang dalam format PDF untuk tampilan identik.</p>'}
              </div>
            </div>`;
        }
      };

      if (isRemoteHttp) {
        setModeTabs([
          { id: 'office', label: 'Office Web Viewer (Akurat)', render: () => renderOfficeOnline(src) },
          { id: 'google', label: 'Google Docs Viewer', render: () => renderGoogleOnline(src) },
          { id: 'local', label: 'Viewer Lokal (Offline)', render: renderLocalOffice }
        ], 'office');
      } else {
        await renderLocalOffice();
      }
      return;
    }

    // 3. Legacy Binary Office: PPT, DOC, XLS
    if (kind === 'ppt' || kind === 'doc' || kind === 'xls') {
      fullEl.style.display = 'inline-flex';
      if (isRemoteHttp) {
        setModeTabs([
          { id: 'office', label: 'Office Web Viewer', render: () => renderOfficeOnline(src) },
          { id: 'google', label: 'Google Docs Viewer', render: () => renderGoogleOnline(src) }
        ], 'office');
      } else {
        bodyEl.innerHTML = `
          <div class="fp-center">
            <div class="file-preview-fallback">
              <span class="file-type-chip ${this.files.badgeClass(kind)}" style="font-size:16px; padding:9px 18px;">${esc(ext)}</span>
              <h4>Format Office Lama (.${esc(ext.toLowerCase())})</h4>
              <p>Format biner lama tidak dapat dibaca langsung secara offline oleh browser. Agar siswa dapat membuka langsung <strong>tanpa mengunduh</strong>, simpan ulang file sebagai <strong>.${esc(ext.toLowerCase())}x</strong> (PowerPoint/Word/Excel modern) atau <strong>.pdf</strong> lalu unggah kembali.</p>
              ${material.content ? `<p style="font-style:italic; color:var(--ink-secondary);">${esc(material.content)}</p>` : ''}
            </div>
          </div>`;
      }
      return;
    }

    // 4. Images
    if (kind === 'image') {
      tabEl.style.display = 'inline-flex';
      fullEl.style.display = 'inline-flex';
      bodyEl.innerHTML = `<div class="fp-center"><img class="file-preview-img" src="${src}" alt="${escAttr(material.title)}"></div>`;
      return;
    }

    // 5. Video
    if (kind === 'video') {
      tabEl.style.display = 'inline-flex';
      fullEl.style.display = 'inline-flex';
      bodyEl.innerHTML = `<div class="fp-center"><video class="file-preview-video" controls src="${src}"></video></div>`;
      return;
    }

    // 6. Audio
    if (kind === 'audio') {
      bodyEl.innerHTML = `
        <div class="fp-center">
          <div class="file-preview-audio-card">
            <div style="font-weight:800; font-size:15px; margin-bottom:6px;">${esc(material.title)}</div>
            <div style="font-size:12.5px; color:var(--ink-muted); margin-bottom:16px;">${esc(fileName)}</div>
            <audio controls src="${src}" style="width:100%;"></audio>
          </div>
        </div>`;
      return;
    }

    // 7. CSV, Markdown, ZIP, HTML, JSON, Plain Text / Code
    if (kind === 'csv' || kind === 'md' || kind === 'html' || kind === 'json' || kind === 'text') {
      try {
        const text = await getTextContent();
        if (kind === 'csv' || kind === 'md') {
          const dv = await this.ensureDocViewer();
          if (dv && kind === 'csv') { dv.renderCsv(text, bodyEl); return; }
          if (dv && kind === 'md') { dv.renderMarkdown(text, bodyEl); return; }
        }
        if (kind === 'html') {
          setModeTabs([
            { id: 'prev', label: 'Preview Halaman (Aman)', render: () => { bodyEl.innerHTML = `<iframe class="file-preview-frame" sandbox="" srcdoc="${escAttr(text)}"></iframe>`; } },
            { id: 'src', label: 'Kode Sumber HTML', render: () => { bodyEl.innerHTML = `<pre class="file-preview-text"><code>${esc(text)}</code></pre>`; } }
          ], 'prev');
          return;
        }
        if (kind === 'json') {
          let pretty = text;
          try { pretty = JSON.stringify(JSON.parse(text), null, 2); } catch {}
          bodyEl.innerHTML = `<pre class="file-preview-text"><code>${esc(pretty)}</code></pre>`;
          return;
        }
        bodyEl.innerHTML = `<pre class="file-preview-text"><code>${esc(text)}</code></pre>`;
      } catch {
        tabEl.style.display = 'inline-flex';
        bodyEl.innerHTML = `
          <div class="fp-center">
            <div class="file-preview-fallback">
              <span class="file-type-chip ft-txt" style="font-size:15px; padding:8px 16px;">${esc(ext)}</span>
              <h4>Preview teks diblokir browser untuk file lokal eksternal</h4>
              <p>Klik tombol <strong>Buka Tab Baru</strong> atau <strong>Unduh</strong> untuk membaca file ini.</p>
            </div>
          </div>`;
      }
      return;
    }

    if (kind === 'zip') {
      try {
        const dv = await this.ensureDocViewer();
        if (dv) { await dv.renderZipList(await getBuffer(), bodyEl); return; }
      } catch (err) {
        bodyEl.innerHTML = `<div class="fp-center"><div class="file-preview-fallback"><h4>Gagal membaca arsip ZIP</h4><p>${esc(err.message)}</p></div></div>`;
        return;
      }
    }

    // Fallback for unsupported binary formats
    bodyEl.innerHTML = `
      <div class="fp-center">
        <div class="file-preview-fallback">
          <span class="file-type-chip ft-doc" style="font-size:16px; padding:9px 18px;">${esc(ext)}</span>
          <h4>${esc(fileName)}</h4>
          <p>Format <strong>.${esc(ext.toLowerCase())}</strong> tidak memiliki viewer bawaan di browser. Silakan klik tombol <strong>Unduh</strong> di kanan atas untuk membukanya dengan aplikasi di perangkat Anda.</p>
          ${material.content ? `<p style="font-style:italic; color:var(--ink-secondary);">${esc(material.content)}</p>` : ''}
        </div>
      </div>`;
  },

  getMeetingHref(num, base = '') {
    const n = Number(num);
    if (n >= 1 && n <= 14) return `${base}PERTEMUAN%20${n}/index.html`;
    return `${base}pertemuan.html?p=${n}`;
  },

  /* Notes / Sapa Guru Feed */
  getFeed() {
    const saved = this.read(LKPD_KEYS.feed, null);
    return Array.isArray(saved) && saved.length ? saved : DEFAULT_FEED.slice();
  },

  addFeedPost(text, customAuthor = '', customColor = '') {
    const clean = (text || '').trim();
    if (!clean) return false;
    const s = this.getSession();
    const id = this.getIdentity();
    const defaultAuthor = s && s.role === 'pegawai'
      ? 'GURU INFORMATIKA'
      : (id.kelompok || (id.kelas ? `KELAS ${id.kelas}` : 'PESERTA DIDIK')).toUpperCase();
    const author = (customAuthor || defaultAuthor).toUpperCase();
    const color = customColor || (s && s.role === 'pegawai' ? '#d95a63' : '#484d7a');
    const list = this.getFeed();
    list.unshift({
      id: `u_${Date.now()}`,
      author,
      color,
      initials: this.getInitials(author),
      text: clean,
      likes: 0,
      liked: false,
      time: 'Baru saja'
    });
    this.write(LKPD_KEYS.feed, list.slice(0, 40));
    return true;
  },

  deleteFeedPost(postId) {
    const list = this.getFeed().filter((p) => p.id !== postId);
    this.write(LKPD_KEYS.feed, list);
  },

  _eyeIcon(isHidden) {
    return isHidden
      ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>'
      : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
  },

  _renderMaterialItemsHtml(items, imgBase = '', opts = {}) {
    const isPegawai = Boolean(opts.isPegawai);
    const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const escAttr = (s) => esc(s).replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    const visibleItems = isPegawai ? items : items.filter((x) => !x.hidden);

    const images = visibleItems.filter((x) => x.type === 'image');
    const files = visibleItems.filter((x) => x.type === 'file');
    const texts = visibleItems.filter((x) => x.type === 'text');
    const links = visibleItems.filter((x) => x.type === 'link');
    let out = '';

    const visBadge = (item) => isPegawai && item.hidden
      ? '<span class="vis-badge vis-badge-hide">Tersembunyi</span>'
      : '';
    const visBtn = (item) => isPegawai
      ? `<button type="button" class="btn btn-sm btn-vis ${item.hidden ? 'is-hidden' : ''}" data-toggle-vis="${escAttr(item.id)}" title="${item.hidden ? 'Tampilkan ke siswa' : 'Sembunyikan dari siswa'}">${this._eyeIcon(item.hidden)}<span>${item.hidden ? 'Tampilkan' : 'Sembunyikan'}</span></button>`
      : '';

    if (images.length) {
      out += `<div class="gallery-grid" style="margin-bottom:${files.length || texts.length || links.length ? '16px' : '0'};">` +
        images.map((im) => {
          const isAbs = /^(https?:|data:|\/)/i.test(im.url);
          const src = isAbs ? im.url : `${imgBase}${encodeURI(im.url)}`;
          return `
            <div class="gallery-item-wrap ${im.hidden ? 'is-hidden-mat' : ''}">
              <button type="button" class="gallery-item" style="width:100%;" data-modal-src="${escAttr(src)}" data-modal-title="${escAttr(im.title)}">
                <img src="${escAttr(src)}" alt="${escAttr(im.title)}">
                <span>${esc(im.title)} ${visBadge(im)}</span>
              </button>
              ${isPegawai ? `<div class="gallery-vis-bar">${visBtn(im)}</div>` : ''}
            </div>
          `;
        }).join('') +
      `</div>`;
    }

    if (files.length) {
      out += `<div class="mat-file-list" style="margin-bottom:${texts.length || links.length ? '14px' : '0'};">` +
        files.map((f) => {
          const fn = f.fileName || f.url || f.title;
          const ext = this.files.getExt(fn);
          const kind = this.files.detectKind(f.fileMime, fn);
          const sizeTxt = this.files.formatBytes(f.fileSize);
          const metaLine = [f.content, fn, sizeTxt].filter(Boolean).join(' • ');
          return `
            <div class="mat-file-card ${f.hidden ? 'is-hidden-mat' : ''}">
              <span class="file-type-chip ${this.files.badgeClass(kind)}">${esc(ext)}</span>
              <div class="mat-file-info">
                <strong>${esc(f.title)} ${visBadge(f)}</strong>
                <span>${esc(metaLine)}</span>
              </div>
              <div class="mat-file-actions">
                ${visBtn(f)}
                <button type="button" class="btn btn-sm btn-primary" data-preview-file="${escAttr(f.id)}">Buka Preview</button>
                <button type="button" class="btn btn-sm" data-download-file="${escAttr(f.id)}">Unduh</button>
              </div>
            </div>
          `;
        }).join('') +
      `</div>`;
    }

    if (texts.length) {
      out += `<div class="mat-text-list">` +
        texts.map((t) => `
          <div class="mat-text-card ${t.hidden ? 'is-hidden-mat' : ''}">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; margin-bottom:6px;">
              <h4 style="margin:0;">${esc(t.title)} ${visBadge(t)}</h4>
              ${visBtn(t)}
            </div>
            <p>${esc(t.content).replace(/\n/g, '<br>')}</p>
          </div>
        `).join('') +
      `</div>`;
    }

    if (links.length) {
      out += `<div class="mat-link-list">` +
        links.map((l) => {
          const info = this.buildLinkEmbedInfo(l.url);
          return `
          <div class="mat-link-item ${l.hidden ? 'is-hidden-mat' : ''}">
            <span class="file-type-chip ${info.badgeClass}">${esc(info.badge)}</span>
            <div class="mat-link-info">
              <strong>${esc(l.title)} ${visBadge(l)}</strong>
              <span>${esc(l.content || l.url)}</span>
            </div>
            <div class="mat-file-actions">
              ${visBtn(l)}
              <button type="button" class="btn btn-sm btn-primary" data-preview-link="${escAttr(l.id)}">Buka Preview</button>
              <a href="${escAttr(info.originalUrl || l.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">Tab Baru</a>
            </div>
          </div>
          `;
        }).join('') +
      `</div>`;
    }

    return out || `<div class="todo-empty" style="padding:24px;">Folder ini belum berisi file atau materi yang ditampilkan.</div>`;
  },

  _bindMaterialEvents(host, allFiles, imgBase = '', meetingNum = null) {
    const self = this;
    host.querySelectorAll('[data-toggle-vis]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (meetingNum == null) return;
        const nowHidden = self.toggleMaterialVisibility(meetingNum, btn.dataset.toggleVis);
        if (nowHidden === null) return;
        self.toast(nowHidden ? 'Item disembunyikan dari siswa.' : 'Item ditampilkan ke siswa.');
      });
    });
    host.querySelectorAll('[data-modal-src]').forEach((btn) => {
      btn.addEventListener('click', () => self.openModal(btn.dataset.modalSrc, btn.dataset.modalTitle));
    });
    host.querySelectorAll('[data-preview-file]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rec = allFiles.find((x) => x.id === btn.dataset.previewFile);
        if (rec) self.openFilePreview(rec, imgBase);
      });
    });
    host.querySelectorAll('[data-preview-link]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rec = allFiles.find((x) => x.id === btn.dataset.previewLink);
        if (rec) self.openLinkPreview(rec);
      });
    });
    host.querySelectorAll('[data-download-file]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const rec = allFiles.find((x) => x.id === btn.dataset.downloadFile);
        if (!rec) return;
        let url = '';
        let revoke = false;
        if (rec.fileId) {
          const saved = await self.files.get(rec.fileId).catch(() => null);
          if (!saved || !saved.blob) { self.toast('File tidak ditemukan di penyimpanan browser.'); return; }
          url = URL.createObjectURL(saved.blob);
          revoke = true;
        } else if (rec.url) {
          url = /^(https?:|data:|\/|blob:)/i.test(rec.url) ? rec.url : `${imgBase}${encodeURI(rec.url)}`;
        }
        const a = document.createElement('a');
        a.href = url;
        a.download = rec.fileName || rec.title || 'file';
        document.body.appendChild(a);
        a.click();
        a.remove();
        if (revoke) setTimeout(() => URL.revokeObjectURL(url), 1000);
      });
    });
  },

  renderSingleFolderContents(meetingNum, folderId, containerId, imgBase = '') {
    const host = document.getElementById(containerId);
    if (!host) return;
    const session = this.getSession();
    const isPegawai = Boolean(session && session.role === 'pegawai');
    const m = this.getMeeting(meetingNum);
    const mats = (m && Array.isArray(m.materials)) ? m.materials : [];
    const folders = (m && Array.isArray(m.folders)) ? m.folders : [];
    const folderIdSet = new Set(folders.map((f) => f.id));
    const items = folderId === '__unfiled__'
      ? mats.filter((x) => !x.folderId || !folderIdSet.has(x.folderId))
      : mats.filter((x) => x.folderId === folderId);
    host.innerHTML = this._renderMaterialItemsHtml(items, imgBase, { isPegawai });
    this._bindMaterialEvents(host, items.filter((x) => x.type === 'file' || x.type === 'link'), imgBase, meetingNum);
  },

  renderMeetingMaterials(meetingNum, containerId, imgBase = '', panelId = '') {
    const host = document.getElementById(containerId);
    if (!host) return;
    const session = this.getSession();
    const isPegawai = Boolean(session && session.role === 'pegawai');
    const m = this.getMeeting(meetingNum);
    const mats = (m && Array.isArray(m.materials)) ? m.materials : [];
    const folders = (m && Array.isArray(m.folders)) ? m.folders.filter((f) => f.status !== 'hidden') : [];
    const folderIdSet = new Set(folders.map((f) => f.id));
    const unfiledAll = mats.filter((x) => !x.folderId || !folderIdSet.has(x.folderId));
    const unfiled = isPegawai ? unfiledAll : unfiledAll.filter((x) => !x.hidden);

    // When a panelId is supplied, show ONLY unfiled items on the meeting overview page
    // because all folder-assigned files now live cleanly inside their own folder page (folder.html).
    if (panelId) {
      const panel = document.getElementById(panelId);
      if (panel) panel.style.display = unfiled.length ? '' : 'none';
      if (!unfiled.length) {
        host.innerHTML = '';
        return;
      }
      host.innerHTML = this._renderMaterialItemsHtml(unfiled, imgBase, { isPegawai });
      this._bindMaterialEvents(host, unfiled.filter((x) => x.type === 'file' || x.type === 'link'), imgBase, meetingNum);
      return;
    }

    const shown = isPegawai ? mats : mats.filter((x) => !x.hidden);
    if (!shown.length) {
      host.innerHTML = `<div class="todo-empty" style="padding:20px;">Belum ada materi ditambahkan untuk Pertemuan ${meetingNum}.</div>`;
      return;
    }
    host.innerHTML = this._renderMaterialItemsHtml(shown, imgBase, { isPegawai });
    this._bindMaterialEvents(host, shown.filter((x) => x.type === 'file' || x.type === 'link'), imgBase, meetingNum);
  },

  toggleFeedLike(postId) {
    const list = this.getFeed().map((p) => {
      if (p.id !== postId) return p;
      const liked = !p.liked;
      return Object.assign({}, p, { liked, likes: Math.max(0, (p.likes || 0) + (liked ? 1 : -1)) });
    });
    this.write(LKPD_KEYS.feed, list);
  },

  /* Custom To Do List */
  getTodos() {
    const saved = this.read(LKPD_KEYS.todos, null);
    return Array.isArray(saved) ? saved : [];
  },

  addTodo(title) {
    const clean = (title || '').trim();
    if (!clean) return false;
    const list = this.getTodos();
    list.unshift({ id: `t_${Date.now()}`, title: clean, status: 'todo' });
    this.write(LKPD_KEYS.todos, list);
    return true;
  },

  cycleTodo(todoId) {
    const order = { todo: 'doing', doing: 'done', done: 'todo' };
    const list = this.getTodos().map((t) => (t.id === todoId ? Object.assign({}, t, { status: order[t.status] || 'todo' }) : t));
    this.write(LKPD_KEYS.todos, list);
  },

  deleteTodo(todoId) {
    const list = this.getTodos().filter((t) => t.id !== todoId);
    this.write(LKPD_KEYS.todos, list);
  },

  flashSave() {
    const el = document.getElementById('saveStatus');
    if (!el) return;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    el.textContent = `✓ Tersimpan ${hh}:${mm}:${ss}`;
  },

  toast(msg) {
    let el = document.getElementById('lkpdToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'lkpdToast';
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
  },

  countWords(text) {
    const t = (text || '').trim();
    return t ? t.split(/\s+/).length : 0;
  },

  bindWordCount(textareaId, counterId) {
    const ta = document.getElementById(textareaId);
    const ct = document.getElementById(counterId);
    if (!ta || !ct) return;
    const update = () => { ct.textContent = `${this.countWords(ta.value)} kata`; };
    ta.addEventListener('input', update);
    update();
  },

  bindIdentity() {
    const syncInputs = () => {
      const data = this.getIdentity();
      ['kelompok', 'kelas', 'anggota'].forEach((field) => {
        const el = document.getElementById(`id_${field}`);
        if (el && document.activeElement !== el) el.value = data[field] || '';
      });
    };
    syncInputs();
    ['kelompok', 'kelas', 'anggota'].forEach((field) => {
      const el = document.getElementById(`id_${field}`);
      if (!el) return;
      const evt = el.tagName === 'SELECT' ? 'change' : 'input';
      el.addEventListener(evt, () => this.setIdentityField(field, el.value));
    });
    window.addEventListener('lkpd:updated', syncInputs);
  },

  getIdentityText() {
    const id = this.getIdentity();
    return [
      `Kelompok : ${id.kelompok || '-'}`,
      `Kelas    : ${id.kelas || '-'}`,
      `Anggota  : ${id.anggota || '-'}`,
    ].join('\n');
  },

  downloadText(filename, content) {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    this.toast(`File "${filename}" diunduh!`);
  },

  openModal(imgSrc, title) {
    let backdrop = document.getElementById('imageModal');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'imageModal';
      backdrop.className = 'modal-backdrop';
      backdrop.innerHTML = `
        <div class="modal-dialog" role="dialog" aria-modal="true">
          <div class="modal-head">
            <h3 id="imageModalTitle">Preview</h3>
            <button type="button" class="btn btn-sm" id="imageModalClose">✕ Tutup</button>
          </div>
          <div class="modal-body center-img">
            <img id="imageModalImg" src="" alt="Preview">
          </div>
        </div>
      `;
      document.body.appendChild(backdrop);
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) backdrop.classList.remove('open');
      });
      document.getElementById('imageModalClose').addEventListener('click', () => {
        backdrop.classList.remove('open');
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') backdrop.classList.remove('open');
      });
    }
    document.getElementById('imageModalTitle').textContent = title || 'Preview Gambar';
    document.getElementById('imageModalImg').src = imgSrc;
    backdrop.classList.add('open');
  },

  bindDoneButton(btnId, itemKey, labelDone = '✓ Selesai', labelTodo = '○ Tandai Selesai') {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    const render = () => {
      const done = this.getMeta().done[itemKey];
      btn.textContent = done ? labelDone : labelTodo;
      btn.classList.toggle('btn-success', done);
      btn.classList.toggle('btn-soft', !done);
    };
    btn.addEventListener('click', () => {
      const nowDone = this.toggleDone(itemKey);
      render();
      this.toast(nowDone ? 'Aktivitas ditandai selesai! 🎉' : 'Status diubah menjadi belum selesai.');
    });
    render();
    window.addEventListener('lkpd:updated', render);
  },

  getP1Progress() {
    const meta = this.getMeta();
    const id = this.getIdentity();

    const d1 = this.read(LKPD_KEYS.p1_lkpd1, {});
    let done1 = 0;
    if (Array.isArray(d1.order) && d1.order.filter(Boolean).length === 3) done1 += 1;
    else if (Array.isArray(d1.order) && d1.order.some(Boolean)) done1 += 0.5;
    if (Array.isArray(d1.examples)) {
      d1.examples.slice(0, 3).forEach((row) => {
        if (row && row.app && row.task && row.benefit) done1 += 1;
      });
    }
    if (d1.definition && d1.definition.trim().length > 5) done1 += 1;
    if (id.kelompok && id.kelas) done1 += 1;
    if (id.anggota) done1 += 1;
    const pct1 = meta.done.lkpd1 ? 100 : Math.min(100, Math.round((done1 / 7) * 100));

    const d2 = this.read(LKPD_KEYS.p1_lkpd2, {});
    let done2 = 0;
    if (Array.isArray(d2.activities)) {
      d2.activities.forEach((a) => { if (a && a.choice) done2 += 1; });
    }
    if (d2.whyNotAll && d2.whyNotAll.trim().length > 5) done2 += 1;
    if (d2.appName && d2.appName.trim().length > 1) done2 += 1;
    if (d2.workflow) {
      ['input', 'analisis', 'keputusan', 'output'].forEach((k) => {
        if (d2.workflow[k] && d2.workflow[k].trim().length > 2) done2 += 1;
      });
    }
    const pct2 = meta.done.lkpd2 ? 100 : Math.min(100, Math.round((done2 / 10) * 100));

    const d3 = this.read(LKPD_KEYS.p1_tes, {});
    let done3 = 0;
    let rightMcq = 0;
    if (d3.mcq) {
      for (let i = 1; i <= 8; i++) {
        if (d3.mcq[i]) done3 += 1;
        if (d3.mcq[i] === TES_KEYS[i]) rightMcq += 1;
      }
    }
    if (d3.essay9 && d3.essay9.trim().length > 5) done3 += 1;
    if (d3.essay10 && d3.essay10.trim().length > 5) done3 += 1;
    const pct3 = meta.done.tes ? 100 : Math.min(100, Math.round((done3 / 10) * 100));
    const tesChecked = Boolean(d3.checked);
    const tesScore = tesChecked ? rightMcq : null;

    const statusOf = (pct, manual) => {
      if (manual || pct >= 100) return 'done';
      if (pct > 0) return 'doing';
      return 'todo';
    };

    const stMateri = meta.done.materi ? 'done' : 'todo';
    const stLkpd1 = statusOf(pct1, meta.done.lkpd1);
    const stLkpd2 = statusOf(pct2, meta.done.lkpd2);
    const stTes = statusOf(pct3, meta.done.tes);

    const allStatuses = [stMateri, stLkpd1, stLkpd2, stTes];
    const countTodo = allStatuses.filter((s) => s === 'todo').length;
    const countDoing = allStatuses.filter((s) => s === 'doing').length;
    const countDone = allStatuses.filter((s) => s === 'done').length;

    const overall = Math.round(((meta.done.materi ? 100 : 0) + pct1 + pct2 + pct3) / 4);
    const completedTasks = [stLkpd1, stLkpd2, stTes].filter((s) => s === 'done').length;

    return {
      materiDone: meta.done.materi,
      lkpd1: pct1,
      lkpd2: pct2,
      tes: pct3,
      tesScore,
      tesChecked,
      overall,
      completedTasks,
      counts: { todo: countTodo, doing: countDoing, done: countDone },
      status: { materi: stMateri, lkpd1: stLkpd1, lkpd2: stLkpd2, tes: stTes }
    };
  },

  getMeetingProgress(meetingNum, base = '') {
    const m = this.getMeeting(meetingNum);
    const meta = this.getMeta();
    const doneMap = meta.done || {};
    const p1 = this.getP1Progress();
    if (!m) {
      return { num: Number(meetingNum), title: `Pertemuan ${meetingNum}`, status: 'upcoming', totalItems: 0, doneCount: 0, doingCount: 0, todoCount: 0, pct: 0, items: [], nextItem: null };
    }
    const folders = Array.isArray(m.folders) ? m.folders.filter((f) => f.status !== 'hidden') : [];
    const items = folders.map((f) => {
      const isInternal = !f.href || f.href === '#materi';
      let href = '';
      if (isInternal) {
        href = this.getFolderHref(m.num, f.id, base);
      } else if (/^(https?:|mailto:|\/)/i.test(f.href)) {
        href = f.href;
      } else {
        href = `${base}PERTEMUAN%20${m.num}/${f.href}`;
      }

      let pct = 0;
      let status = 'todo';
      let sub = `Pertemuan ${m.num}`;

      if (f.progressKey === 'materi') {
        status = p1.status.materi;
        pct = p1.materiDone ? 100 : 0;
        sub = `Pertemuan ${m.num} • ${p1.materiDone ? 'Sudah dibaca' : 'Belum dibaca'}`;
      } else if (f.progressKey === 'lkpd1' || f.progressKey === 'lkpd2' || f.progressKey === 'tes') {
        pct = p1[f.progressKey];
        status = p1.status[f.progressKey];
        sub = f.progressKey === 'tes' && p1.tesChecked
          ? `Pertemuan ${m.num} • Skor PG: ${p1.tesScore}/8`
          : `Pertemuan ${m.num} • ${pct}% terisi`;
      } else {
        const isDone = Boolean(doneMap[f.id]);
        pct = isDone ? 100 : 0;
        status = isDone ? 'done' : 'todo';
        const matCount = ((m.materials || []).filter((x) => x.folderId === f.id && !x.hidden)).length;
        sub = `Pertemuan ${m.num} • ${isDone ? 'Selesai' : `${matCount} file`}`;
      }

      const shortName = f.name.replace(/^\d+\.\s*/, '');
      const ctaLabel = status === 'doing' ? `Lanjutkan ${shortName}` : `Mulai ${shortName}`;
      return {
        id: f.id,
        meetingNum: m.num,
        title: f.name,
        shortName,
        category: f.category,
        sub,
        pct,
        status,
        href,
        ctaLabel: f.btnLabel ? f.btnLabel.replace(/\s*[→↓]\s*$/, '') : ctaLabel
      };
    });

    const totalItems = items.length;
    const doneCount = items.filter((i) => i.status === 'done').length;
    const doingCount = items.filter((i) => i.status === 'doing').length;
    const todoCount = items.filter((i) => i.status === 'todo').length;
    const pct = totalItems > 0 ? Math.round(items.reduce((s, i) => s + i.pct, 0) / totalItems) : 0;
    const nextItem = items.find((i) => i.status === 'doing') || items.find((i) => i.status === 'todo') || null;

    return {
      num: m.num,
      title: m.title,
      status: m.status,
      totalItems,
      doneCount,
      doingCount,
      todoCount,
      pct,
      items,
      nextItem
    };
  },

  getActiveProgress(base = '') {
    const cfg = this.getCourseConfig();
    const activeMeetingsRaw = cfg.meetings.filter((m) => m.status === 'active');
    const activeMeetings = activeMeetingsRaw.map((m) => this.getMeetingProgress(m.num, base));
    const allItems = activeMeetings.flatMap((mp) => mp.items);

    const totalItems = allItems.length;
    const doneCount = allItems.filter((i) => i.status === 'done').length;
    const doingCount = allItems.filter((i) => i.status === 'doing').length;
    const todoCount = allItems.filter((i) => i.status === 'todo').length;
    const overall = totalItems > 0
      ? Math.round(allItems.reduce((sum, i) => sum + i.pct, 0) / totalItems)
      : 0;

    const nextItem = allItems.find((i) => i.status === 'doing')
      || allItems.find((i) => i.status === 'todo')
      || null;

    return {
      activeCount: activeMeetings.length,
      activeMeetings,
      items: allItems,
      totalItems,
      counts: { todo: todoCount, doing: doingCount, done: doneCount },
      overall,
      nextItem,
      p1: this.getP1Progress()
    };
  },

  getNextLesson(base = '') {
    const ap = this.getActiveProgress(base);
    if (ap.nextItem) {
      const label = ap.nextItem.status === 'doing'
        ? `Lanjutkan ${ap.nextItem.ctaLabel.replace(/^(Buka|Mulai|Lihat)\s+/i, '')}`
        : ap.nextItem.ctaLabel;
      return { label, href: ap.nextItem.href };
    }
    if (ap.activeMeetings.length) {
      const first = ap.activeMeetings[0];
      return { label: `Tinjau Pertemuan ${first.num}`, href: this.getMeetingHref(first.num, base) };
    }
    return { label: 'Lihat Daftar Pertemuan', href: `${base}index.html` };
  }
};

window.LKPD.applyThemeMode();

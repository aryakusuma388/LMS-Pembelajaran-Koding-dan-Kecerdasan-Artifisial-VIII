/* ==========================================================================
   SMP TELKOM MAKASSAR — LMS SHELL (Topbar + Slide-Over Drawer + Profile Modal)
   Matches the uploaded SMP Telkom Makassar Digits Portal design cleanly.
   ========================================================================== */

(function () {
  const MOON_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  const SUN_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
  const LOCK_SVG = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`;
  const HOME_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`;
  const FOLDER_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`;
  const GEAR_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`;

  function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function initShell() {
    const body = document.body;
    if (!body || body.dataset.shellMounted) return;

    const base = body.dataset.base || '';
    const active = body.dataset.active || 'dashboard';

    // Mandatory authentication gate before accessing dashboard or any module page
    const session = window.LKPD && window.LKPD.getSession ? window.LKPD.getSession() : null;
    if (active !== 'login' && !session) {
      document.documentElement.style.visibility = 'hidden';
      window.location.replace(`${base}login.html`);
      return;
    }
    // Role guard: only Pegawai may access admin management panel
    if (active === 'admin' && session.role !== 'pegawai') {
      document.documentElement.style.visibility = 'hidden';
      window.location.replace(`${base}index.html`);
      return;
    }

    // Detect current meeting number from data-active or query string (?p=X)
    let currentMeetingNum = null;
    const activeMatch = active.match(/^p(\d+)/);
    if (activeMatch) {
      currentMeetingNum = Number(activeMatch[1]);
    } else if (active === 'p-dyn' || active === 'p-folder') {
      const qp = new URLSearchParams(window.location.search).get('p');
      if (qp) currentMeetingNum = Number(qp);
    }

    // Lock guard: Siswa cannot open meetings labeled "Segera" (upcoming) or hidden
    if (session.role === 'siswa' && currentMeetingNum !== null && window.LKPD.getMeeting) {
      const curMeeting = window.LKPD.getMeeting(currentMeetingNum);
      if (!curMeeting || curMeeting.status !== 'active') {
        try {
          sessionStorage.setItem('lkpd_locked_notice', `Pertemuan ${currentMeetingNum} masih berstatus Segera dan belum dibuka oleh guru.`);
        } catch {}
        document.documentElement.style.visibility = 'hidden';
        window.location.replace(`${base}index.html`);
        return;
      }
    }

    body.dataset.shellMounted = 'true';
    const crumbText = body.dataset.crumb || '';
    const crumbParent = body.dataset.parentLabel || '';
    const crumbParentHref = body.dataset.parentHref || '';
    const isNarrow = body.dataset.width === 'narrow';
    const logoSrc = `${base}assets/logo.jpg`;
    const logoImg = (cls = 'brand-school-logo') => `<img src="${logoSrc}" alt="Logo SMP Telkom Makassar" class="${cls}">`;

    // Set favicon on every page using assets/logo.jpg
    if (!document.querySelector('link[rel="icon"]')) {
      const fav = document.createElement('link');
      fav.rel = 'icon';
      fav.type = 'image/jpeg';
      fav.href = logoSrc;
      document.head.appendChild(fav);
    }

    // Auto-load client-side offline document viewer (PPTX, DOCX, XLSX, CSV, MD, ZIP)
    if (!window.DocViewer && !document.querySelector('script[data-doc-viewer]')) {
      const dv = document.createElement('script');
      dv.src = `${base}assets/doc-viewer.js`;
      dv.setAttribute('data-doc-viewer', '1');
      document.head.appendChild(dv);
    }

    const existingMain = document.querySelector('main.lms-page');
    if (!existingMain) return;

    const app = document.createElement('div');
    app.className = 'lms-app';

    const overlay = document.createElement('div');
    overlay.className = 'lms-overlay';
    overlay.id = 'lmsOverlay';

    const sidebar = document.createElement('aside');
    sidebar.className = 'lms-sidebar';
    sidebar.id = 'lmsSidebar';
    sidebar.setAttribute('aria-label', 'Menu 14 Pertemuan');

    const topbar = document.createElement('header');
    topbar.className = 'lms-topbar';

    const mainCol = document.createElement('div');
    mainCol.className = 'lms-main';

    const contentWrap = document.createElement('div');
    contentWrap.className = `lms-content ${isNarrow ? 'lms-content-narrow' : ''}`;
    contentWrap.appendChild(existingMain);

    const footer = document.createElement('footer');
    footer.className = 'lms-footer';
    footer.textContent = 'SMP TELKOM MAKASSAR • LMS LKPD Digital Kelas 8 Semester 2 (Angkatan 2025) • Tersimpan otomatis lokal di browser.';

    let crumbHtml = '';
    const cfgForTop = window.LKPD.getCourseConfig();
    if (active !== 'dashboard' && active !== 'admin') {
      crumbHtml = `<nav class="breadcrumb" aria-label="Breadcrumb"><a href="${base}index.html">Beranda</a>`;
      if (crumbParent && crumbParentHref) {
        crumbHtml += `<span class="sep">/</span><a href="${crumbParentHref}">${crumbParent}</a>`;
      }
      if (crumbText) crumbHtml += `<span class="sep">/</span><span class="current">${crumbText}</span>`;
      crumbHtml += `</nav>`;
    } else if (active === 'admin') {
      crumbHtml = `<span class="brand-school-sub">Panel Manajemen Guru / Pegawai</span>`;
    } else {
      crumbHtml = `<span class="brand-school-sub" id="topCourseSubtitle">${escapeHtml(cfgForTop.courseTitle)}</span>`;
    }

    topbar.innerHTML = `
      <div class="topbar-left">
        <button type="button" class="menu-btn" id="lmsMenuBtn" title="Buka menu 14 pertemuan" aria-label="Buka menu">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
            <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
        </button>
        <a href="${base}index.html" class="brand-school">
          ${logoImg('brand-school-logo')}
          <span class="brand-school-text">SMP TELKOM MAKASSAR</span>
        </a>
        ${crumbHtml}
      </div>
      <div class="topbar-right">
        ${session.role === 'pegawai' && active !== 'admin' ? `<a href="${base}admin.html" class="btn btn-sm btn-primary">Panel Manajemen</a>` : ''}
        ${session.role === 'pegawai' && active === 'admin' ? `<a href="${base}index.html" class="btn btn-sm">Lihat Menu Siswa</a>` : ''}
        <button type="button" class="icon-btn" id="lmsModeBtn" title="Ganti mode terang / gelap" aria-label="Ganti tema">${MOON_SVG}</button>
        <button type="button" class="user-pill" id="lmsTopProfileBtn" title="Keluar dari akun">
          <span class="avatar-slate" id="topAvatar">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zm0 2c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5z"/>
            </svg>
          </span>
          <span class="name" id="topUserName">KELAS 8 • SEMESTER 2</span>
          <span class="chev">⌄</span>
        </button>
      </div>
    `;

    function dotHtml(st) {
      if (st === 'done') return '<span class="status-dot done" title="Selesai">✓</span>';
      if (st === 'doing') return '<span class="status-dot doing" title="Sedang dikerjakan">●</span>';
      return '<span class="status-dot" title="Belum mulai"></span>';
    }

    function renderSidebar() {
      const p = window.LKPD.getP1Progress();
      const id = window.LKPD.getIdentity();
      const s = window.LKPD.getSession();
      const displayName = s
        ? (s.role === 'pegawai' ? s.displayName : (id.kelompok ? `${id.kelompok.toUpperCase()} (${s.username})` : s.displayName))
        : (id.kelompok ? `${id.kelompok.toUpperCase()}${id.kelas ? ' • ' + id.kelas.toUpperCase() : ''}` : 'KELAS 8 • SEMESTER 2');

      const topNm = document.getElementById('topUserName');
      if (topNm) topNm.textContent = displayName;
      const modeBtn = document.getElementById('lmsModeBtn');
      if (modeBtn) modeBtn.innerHTML = document.documentElement.getAttribute('data-mode') === 'dark' ? SUN_SVG : MOON_SVG;

      const cfg = window.LKPD.getCourseConfig();
      const subEl = document.getElementById('topCourseSubtitle');
      if (subEl) subEl.textContent = cfg.courseTitle;

      const isSiswa = Boolean(s && s.role === 'siswa');
      const ap = window.LKPD.getActiveProgress(base);
      const visibleMeetings = cfg.meetings.filter((m) => m.status !== 'hidden');
      const urlParams = new URLSearchParams(window.location.search);
      const curFolderParam = urlParams.get('f') || '';

      const modulesHtml = visibleMeetings.map((m) => {
        const isActiveMeeting = m.status === 'active';
        const meetingHref = window.LKPD.getMeetingHref(m.num, base);
        const key = `p${m.num}`;

        if (isActiveMeeting) {
          const mp = window.LKPD.getMeetingProgress(m.num, base);
          const expanded = currentMeetingNum === Number(m.num) || (active === 'dashboard' && Number(m.num) === ap.activeMeetings[0]?.num);
          const subLinksHtml = mp.items.map((it) => {
            const isItemActive = (active === 'p-folder' && currentMeetingNum === Number(m.num) && curFolderParam === it.id)
              || (it.id === 'p1_f_lkpd1' && active === 'p1-lkpd1')
              || (it.id === 'p1_f_lkpd2' && active === 'p1-lkpd2')
              || (it.id === 'p1_f_asesmen' && active === 'p1-tes');
            return `
              <a href="${it.href}" class="sb-sublink ${isItemActive ? 'active' : ''}">
                <span class="sub-text">${escapeHtml(it.shortName)}</span>${dotHtml(it.status)}
              </a>
            `;
          }).join('');

          return `
            <div class="sb-module">
              <button type="button" class="sb-module-head" data-sb-toggle="${m.num}" aria-expanded="${expanded ? 'true' : 'false'}">
                <span style="min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${String(m.num).padStart(2, '0')}. ${escapeHtml(m.title)}</span>
                <span style="font-size:11px; color:var(--ink-muted); flex-shrink:0;">${mp.doneCount}/${mp.totalItems}</span>
              </button>
              <div class="sb-module-body" data-sb-body="${m.num}" style="${expanded ? 'display:flex;' : 'display:none;'}">
                <a href="${meetingHref}" class="sb-sublink ${active === key ? 'active' : ''}">
                  <span class="sub-text">Ringkasan Pertemuan</span>
                  <span style="font-family:var(--font-mono); font-size:10.5px; color:var(--ink-muted);">${mp.pct}%</span>
                </a>
                ${subLinksHtml}
              </div>
            </div>
          `;
        }

        // Non-active ("Segera") meeting
        if (isSiswa) {
          return `
            <button type="button" class="sb-link is-locked" data-locked-meeting="${m.num}" title="Belum dibuka oleh guru">
              <span class="sb-ico" style="font-family:var(--font-mono); font-size:11px; font-weight:700;">${String(m.num).padStart(2, '0')}</span>
              <span class="sb-label">${escapeHtml(m.title)}</span>
              <span class="sb-lock-tag" title="Terkunci">${LOCK_SVG}</span>
            </button>
          `;
        }

        return `
          <a href="${meetingHref}" class="sb-link ${active === key ? 'active' : ''}" title="Status: Segera Hadir (hanya dapat dibuka oleh Pegawai)">
            <span class="sb-ico" style="font-family:var(--font-mono); font-size:11px; font-weight:700;">${String(m.num).padStart(2, '0')}</span>
            <span class="sb-label">${escapeHtml(m.title)}</span>
            <span class="sb-segera-tag">Segera</span>
          </a>
        `;
      }).join('');

      sidebar.innerHTML = `
        <div class="lms-sidebar-head">
          <a href="${base}index.html" class="brand-school" style="gap:8px;">
            ${logoImg('brand-school-logo brand-school-logo-sm')}
            <span class="brand-school-text" style="font-size:13.5px;">SMP TELKOM MAKASSAR</span>
          </a>
          <button type="button" class="lms-close-btn" id="lmsCloseBtn" aria-label="Tutup menu">✕</button>
        </div>

        <div class="lms-sidebar-scroll">
          <div class="sb-progress-card">
            <div class="sb-progress-row">
              <span>Progres Pertemuan Aktif</span>
              <span class="pct">${ap.overall}%</span>
            </div>
            <div class="progress-bar">
              <div class="progress-fill ${ap.overall === 100 && ap.totalItems > 0 ? 'green' : ''}" style="width:${ap.overall}%"></div>
            </div>
          </div>

          <div class="sb-section-label">Navigasi Utama</div>
          <nav class="sb-nav">
            ${s && s.role === 'pegawai' ? `
              <a href="${base}admin.html" class="sb-link ${active === 'admin' ? 'active' : ''}">
                <span class="sb-ico">${GEAR_SVG}</span>
                <span class="sb-label">Panel Manajemen</span>
              </a>
            ` : ''}
            <a href="${base}index.html" class="sb-link ${active === 'dashboard' ? 'active' : ''}">
              <span class="sb-ico">${HOME_SVG}</span>
              <span class="sb-label">Beranda Siswa</span>
            </a>
            ${!isSiswa || window.LKPD.getMeeting(1)?.status === 'active' ? `
              <a href="${base}PERTEMUAN%201/LKPD/index.html" class="sb-link ${active === 'p1-folder' ? 'active' : ''}">
                <span class="sb-ico">${FOLDER_SVG}</span>
                <span class="sb-label">Folder LKPD (P1)</span>
              </a>
            ` : ''}
          </nav>

          <div class="sb-section-label">Daftar Pertemuan (${visibleMeetings.length})</div>
          <div class="sb-nav">${modulesHtml}</div>
        </div>

        <div class="sb-footer">
          <button type="button" class="btn btn-sm btn-danger-ghost" id="sbLogoutBtn" style="width:100%; justify-content:center; border:1px solid var(--danger-border);">
            Keluar (Logout)
          </button>
        </div>
      `;

      document.getElementById('lmsCloseBtn').addEventListener('click', closeDrawer);
      document.getElementById('sbLogoutBtn').addEventListener('click', openLogoutModal);

      sidebar.querySelectorAll('[data-sb-toggle]').forEach((tgl) => {
        tgl.addEventListener('click', () => {
          const num = tgl.dataset.sbToggle;
          const bdy = sidebar.querySelector(`[data-sb-body="${num}"]`);
          if (!bdy) return;
          const isOpen = bdy.style.display !== 'none';
          bdy.style.display = isOpen ? 'none' : 'flex';
          tgl.setAttribute('aria-expanded', String(!isOpen));
        });
      });

      sidebar.querySelectorAll('[data-locked-meeting]').forEach((btn) => {
        btn.addEventListener('click', () => {
          window.LKPD.toast(`Pertemuan ${btn.dataset.lockedMeeting} masih berstatus Segera dan belum dibuka oleh guru.`);
        });
      });
    }

    function openDrawer() {
      sidebar.classList.add('open');
      overlay.classList.add('open');
    }
    function closeDrawer() {
      sidebar.classList.remove('open');
      overlay.classList.remove('open');
    }

    function openLogoutModal() {
      closeDrawer();
      let modal = document.getElementById('lmsLogoutModal');
      if (!modal) {
        modal = document.createElement('div');
        modal.id = 'lmsLogoutModal';
        modal.className = 'modal-backdrop';
        modal.innerHTML = `
          <div class="modal-dialog modal-sm" role="dialog" aria-modal="true" aria-labelledby="logoutTitle">
            <div class="modal-head">
              <h3 id="logoutTitle" style="display:flex; align-items:center; gap:8px;">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="var(--telkom-red)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                  <polyline points="16 17 21 12 16 7"/>
                  <line x1="21" y1="12" x2="9" y2="12"/>
                </svg>
                Konfirmasi Keluar
              </h3>
              <button type="button" class="btn btn-sm" id="logoutClose" aria-label="Tutup">✕</button>
            </div>
            <div class="modal-body" style="background:var(--surface); padding:22px 20px; text-align:center;">
              <div style="width:52px; height:52px; border-radius:50%; background:var(--danger-bg); color:var(--telkom-red); display:grid; place-items:center; margin:0 auto 14px;">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                  <polyline points="16 17 21 12 16 7"/>
                  <line x1="21" y1="12" x2="9" y2="12"/>
                </svg>
              </div>
              <p style="margin:0 0 6px; font-size:15px; font-weight:800; color:var(--ink);">Apakah Anda yakin ingin keluar?</p>
              <p id="logoutUserInfo" style="margin:0; font-size:12.5px; color:var(--ink-muted);"></p>
            </div>
            <div class="modal-foot" style="justify-content:center; gap:10px; padding:14px 20px;">
              <button type="button" class="btn btn-sm" id="logoutCancel" style="min-width:110px;">Batal</button>
              <button type="button" class="btn btn-sm" id="logoutConfirm" style="min-width:110px; background:var(--telkom-red); border-color:var(--telkom-red); color:#fff;">Keluar</button>
            </div>
          </div>
        `;
        document.body.appendChild(modal);
        const close = () => modal.classList.remove('open');
        modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
        document.getElementById('logoutClose').addEventListener('click', close);
        document.getElementById('logoutCancel').addEventListener('click', close);
        document.getElementById('logoutConfirm').addEventListener('click', () => {
          close();
          window.LKPD.logout(base);
        });
        document.addEventListener('keydown', (e) => {
          if (e.key === 'Escape' && modal.classList.contains('open')) close();
        });
      }
      const s = window.LKPD.getSession();
      const infoEl = document.getElementById('logoutUserInfo');
      if (infoEl) {
        infoEl.textContent = s
          ? `Anda sedang masuk sebagai ${s.roleLabel} (${s.displayName}).`
          : 'Anda akan diarahkan kembali ke halaman login.';
      }
      modal.classList.add('open');
      setTimeout(() => document.getElementById('logoutCancel').focus(), 40);
    }

    mainCol.appendChild(contentWrap);
    mainCol.appendChild(footer);
    app.appendChild(overlay);
    app.appendChild(sidebar);
    app.appendChild(topbar);
    app.appendChild(mainCol);
    body.prepend(app);

    renderSidebar();

    overlay.addEventListener('click', closeDrawer);
    document.getElementById('lmsMenuBtn').addEventListener('click', openDrawer);
    document.getElementById('lmsTopProfileBtn').addEventListener('click', openLogoutModal);
    document.getElementById('lmsModeBtn').addEventListener('click', () => {
      const m = window.LKPD.toggleThemeMode();
      window.LKPD.toast(m === 'dark' ? 'Mode gelap aktif' : 'Mode terang aktif');
    });
    window.addEventListener('lkpd:updated', renderSidebar);
    window.LKPD.openLogoutModal = openLogoutModal;
    window.LKPD.openProfileModal = openLogoutModal;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initShell);
  } else {
    initShell();
  }
})();

/* =========================================
   DATA PROYEK (GANTI / TAMBAH GAMBAR DI assets/)
   ========================================= */
const PROJECTS = [
  {
    id: "desain-grafis",
    title: "Desain Grafis & Materi Publikasi",
    category: "desain",
    categoryLabel: "Desain",
    period: "Freelance",
    image: "", // Contoh: "assets/karya-desain.jpg"
    summary: "Pembuatan materi visual seperti poster, pamflet, dan konten media sosial dengan komposisi rapi dan tipografi yang jelas.",
    description: "Showcase contoh kategori pekerjaan freelance desain grafis yang menerapkan prinsip dasar DKV—mulai dari hierarki informasi, keseimbangan ruang kosong, pemilihan warna yang tidak berlebihan, hingga penyesuaian ukuran untuk media digital.",
    role: "Desainer Grafis Freelance",
    tools: ["Canva", "Photoshop", "Tipografi"]
  },
  {
    id: "editing-video",
    title: "Editing Video & Konten Pendek",
    category: "editing",
    categoryLabel: "Editing",
    period: "Freelance",
    image: "", // Contoh: "assets/karya-editing.jpg"
    summary: "Penyuntingan potongan klip, ritme transisi, penyesuaian warna, audio, dan teks untuk kebutuhan video digital.",
    description: "Rangkaian hasil kerja editing yang berfokus pada alur cerita yang enak diikuti, sinkronisasi audio yang rapi, serta teks layar yang terbaca jelas di perangkat ponsel.",
    role: "Editor Video Freelance",
    tools: ["CapCut / Premiere", "Audio Sync", "Color Adjustment"]
  },
  {
    id: "dokumentasi-mevicone",
    title: "Dokumentasi Lomba & Acara Sekolah",
    category: "dokumentasi",
    categoryLabel: "Dokumentasi",
    period: "MevicOne",
    image: "", // Contoh: "assets/karya-dokumentasi.jpg"
    summary: "Pengambilan foto dan rekaman momen kegiatan serta kompetisi sekolah bersama organisasi MevicOne.",
    description: "Dokumentasi visual acara dan perlombaan yang mewakili sekolah. Melatih kecepatan menangkap momen penting di lapangan, koordinasi tim liputan, serta kurasi hasil foto/video sebelum dipublikasikan.",
    role: "Tim Dokumentasi & Lomba",
    tools: ["Fotografi", "Videografi", "Seleksi Media"]
  },
  {
    id: "website-portofolio",
    title: "Website Portofolio Pribadi",
    category: "web",
    categoryLabel: "Web",
    period: "Tugas Web",
    image: "",
    summary: "Halaman portofolio responsif yang dibangun menggunakan HTML, CSS, dan JavaScript murni tanpa framework.",
    description: "Menampilkan profil, kemampuan, daftar proyek, pengalaman lintas bidang, dan informasi kontak dalam satu halaman ringan. Dilengkapi mode terang/gelap, animasi transisi halus, filter kategori, modal detail, dan validasi form kontak.",
    role: "Pembuat Website",
    tools: ["HTML5", "CSS3", "JavaScript"]
  }
];

/* =========================================
   DATA PENGALAMAN KERJA, ORGANISASI & PENDIDIKAN
   ========================================= */
const EXPERIENCES = [
  {
    type: "kerja",
    typeLabel: "Kerja",
    period: "Freelance",
    title: "Freelance Desain & Editing",
    subtitle: "Bidang Kreatif",
    description: "Mengerjakan kebutuhan desain grafis dan editing foto/video secara mandiri, mulai dari menerjemahkan arahan klien, mengatur komposisi visual, melakukan revisi, hingga mengirim hasil tepat waktu.",
    tags: ["Desain Grafis", "Editing", "Manajemen Waktu"]
  },
  {
    type: "kerja",
    typeLabel: "Kerja",
    period: "Industri",
    title: "PT. YMPI",
    subtitle: "Bidang Industri / Manufaktur",
    description: "Berpengalaman bekerja dalam alur kerja industri yang menuntut kedisiplinan waktu, kepatuhan terhadap prosedur kerja (SOP), ketelitian, serta kerja sama untuk menjaga target dan mutu hasil.",
    tags: ["Disiplin", "SOP", "Ketelitian"]
  },
  {
    type: "kerja",
    typeLabel: "Kerja",
    period: "Penjualan",
    title: "Sales",
    subtitle: "Bidang Penjualan & Komunikasi",
    description: "Berinteraksi langsung dengan calon pembeli, menjelaskan informasi produk secara jelas dan ramah, membangun kepercayaan pelanggan, serta terbiasa bekerja dengan target penjualan.",
    tags: ["Komunikasi", "Pelayanan", "Target"]
  },
  {
    type: "kerja",
    typeLabel: "Kerja",
    period: "F&B",
    title: "Kitchen di Sebuah Kafe",
    subtitle: "Operasional Dapur & Penyajian",
    description: "Terlibat dalam persiapan dan pengolahan pesanan di area dapur kafe dengan menjaga kebersihan, konsistensi penyajian, kecepatan kerja saat jam ramai, dan koordinasi bersama tim.",
    tags: ["Kerja Tim", "Cepat Tanggap", "Kebersihan"]
  },
  {
    type: "organisasi",
    typeLabel: "Organisasi",
    period: "Sekolah",
    title: "MevicOne",
    subtitle: "Organisasi Lomba & Dokumentasi Sekolah",
    description: "Aktif mengikuti kegiatan perlombaan serta membantu pendokumentasian acara untuk dan mewakili sekolah. Mengasah kesiapan tim, pengolahan visual, serta tanggung jawab di lapangan.",
    tags: ["Lomba", "Dokumentasi", "Kerja Tim"]
  },
  {
    type: "organisasi",
    typeLabel: "Organisasi",
    period: "Sekolah",
    title: "MPK (Majelis Perwakilan Kelas)",
    subtitle: "Organisasi Kesiswaan",
    description: "Berpartisipasi dalam wadah perwakilan siswa tingkat kelas untuk menampung aspirasi, berkoordinasi antar pengurus, dan mendukung kelancaran kegiatan sekolah.",
    tags: ["Koordinasi", "Aspirasi Siswa", "Organisasi"]
  },
  {
    type: "pendidikan",
    typeLabel: "Pendidikan",
    period: "Alumni SMK",
    title: "SMK — Jurusan DKV",
    subtitle: "Desain Komunikasi Visual",
    description: "Mempelajari dasar-dasar komunikasi visual, desain grafis, tipografi, komposisi warna, ilustrasi, fotografi, videografi, serta pengolahan media digital.",
    tags: ["Desain Grafis", "Tipografi", "Fotografi & Video"]
  }
];

/* SVG miniatur aman untuk thumbnail kartu proyek saat image masih kosong */
const COVER_SVGS = {
  desain: `<svg viewBox="0 0 280 140" width="200" height="100" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
    <rect x="24" y="18" width="96" height="104" rx="8" fill="currentColor" fill-opacity="0.1"/>
    <rect x="38" y="34" width="68" height="40" rx="4" fill="currentColor" fill-opacity="0.18"/>
    <line x1="38" y1="88" x2="96" y2="88" stroke-width="3" stroke-linecap="round"/>
    <line x1="38" y1="102" x2="78" y2="102" stroke-opacity="0.55" stroke-linecap="round"/>
    <rect x="138" y="18" width="118" height="50" rx="8" fill="currentColor" fill-opacity="0.08"/>
    <circle cx="164" cy="43" r="12" fill="currentColor" fill-opacity="0.2"/>
    <line x1="186" y1="38" x2="238" y2="38" stroke-linecap="round"/>
    <line x1="186" y1="49" x2="222" y2="49" stroke-opacity="0.55" stroke-linecap="round"/>
    <rect x="138" y="80" width="54" height="42" rx="8" fill="currentColor" fill-opacity="0.12"/>
    <rect x="202" y="80" width="54" height="42" rx="8" fill="currentColor" fill-opacity="0.12"/>
  </svg>`,
  editing: `<svg viewBox="0 0 280 140" width="200" height="100" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
    <rect x="64" y="16" width="152" height="66" rx="8" fill="currentColor" fill-opacity="0.1"/>
    <polygon points="130,36 130,62 154,49" fill="currentColor" fill-opacity="0.35"/>
    <rect x="26" y="96" width="76" height="14" rx="4" fill="currentColor" fill-opacity="0.22"/>
    <rect x="110" y="96" width="96" height="14" rx="4" fill="currentColor" fill-opacity="0.12"/>
    <rect x="214" y="96" width="40" height="14" rx="4" fill="currentColor" fill-opacity="0.2"/>
    <rect x="26" y="116" width="136" height="10" rx="3" fill="currentColor" fill-opacity="0.12"/>
    <rect x="170" y="116" width="84" height="10" rx="3" fill="currentColor" fill-opacity="0.18"/>
    <line x1="140" y1="88" x2="140" y2="132" stroke-width="2.5"/>
  </svg>`,
  dokumentasi: `<svg viewBox="0 0 280 140" width="200" height="100" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M58 40V26h18M222 40V26h-18M58 100v14h18M222 100v14h-18"/>
    <circle cx="140" cy="70" r="28" fill="currentColor" fill-opacity="0.1"/>
    <circle cx="140" cy="70" r="14" fill="currentColor" fill-opacity="0.22"/>
    <line x1="140" y1="30" x2="140" y2="38" stroke-opacity="0.5"/>
    <line x1="140" y1="102" x2="140" y2="110" stroke-opacity="0.5"/>
    <line x1="88" y1="70" x2="100" y2="70" stroke-opacity="0.5"/>
    <line x1="180" y1="70" x2="192" y2="70" stroke-opacity="0.5"/>
    <circle cx="204" cy="40" r="4" fill="currentColor" stroke="none"/>
  </svg>`,
  web: `<svg viewBox="0 0 280 140" width="200" height="100" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
    <rect x="34" y="18" width="212" height="104" rx="10" fill="currentColor" fill-opacity="0.08"/>
    <line x1="34" y1="42" x2="246" y2="42"/>
    <circle cx="52" cy="30" r="3" fill="currentColor" stroke="none"/>
    <circle cx="64" cy="30" r="3" fill="currentColor" fill-opacity="0.55" stroke="none"/>
    <circle cx="76" cy="30" r="3" fill="currentColor" fill-opacity="0.3" stroke="none"/>
    <line x1="56" y1="62" x2="148" y2="62" stroke-width="3" stroke-linecap="round"/>
    <line x1="56" y1="78" x2="128" y2="78" stroke-opacity="0.55" stroke-linecap="round"/>
    <rect x="56" y="92" width="52" height="16" rx="4" fill="currentColor" fill-opacity="0.22"/>
    <rect x="172" y="56" width="52" height="52" rx="8" fill="currentColor" fill-opacity="0.14"/>
  </svg>`
};

/* =========================================
   DETEKSI PREFERENSI PERANGKAT
   ========================================= */
const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const FINE_POINTER = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* =========================================
   PENYIMPANAN TEMA AMAN (TERMASUK file://)
   ========================================= */
function getSavedTheme() {
  try {
    return localStorage.getItem("portfolio-theme");
  } catch {
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem("portfolio-theme", theme);
  } catch {
    /* Abaikan jika browser membatasi localStorage */
  }
}

function applyInitialTheme() {
  const saved = getSavedTheme();
  const initialTheme = saved === "dark" || saved === "light" ? saved : "light";
  document.documentElement.setAttribute("data-theme", initialTheme);
}

applyInitialTheme();

/* =========================================
   INISIALISASI
   ========================================= */
document.addEventListener("DOMContentLoaded", () => {
  initFooterYear();
  initThemeToggle();
  initNavbarAndProgress();
  initHeroTilt();
  initMagneticButtons();
  initProjects();
  initExperiences();
  initScrollReveal();
  initCopyEmail();
  initContactForm();
});

/* 1. Tahun otomatis di footer */
function initFooterYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* 2. Mode terang / gelap */
function initThemeToggle() {
  const toggleBtn = document.getElementById("themeToggle");
  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    saveTheme(next);
  });
}

/* 3. Navbar: garis bawah geser, menu HP, highlight aktif & progress bar */
function initNavbarAndProgress() {
  const navbar = document.getElementById("navbar");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navIndicator = document.getElementById("navIndicator");
  const progressBar = document.getElementById("scrollProgress");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  let currentActiveId = "";
  let scrollTicking = false;

  function moveNavIndicator(activeLink, animate = true) {
    if (!navMenu || !navIndicator || !activeLink) return;
    if (window.innerWidth <= 680) {
      navMenu.classList.remove("has-indicator");
      return;
    }

    if (!animate) {
      navIndicator.classList.add("is-snapping");
    }

    navIndicator.style.width = `${activeLink.offsetWidth}px`;
    navIndicator.style.transform = `translate3d(${activeLink.offsetLeft}px, 0, 0)`;
    navMenu.classList.add("has-indicator");

    if (!animate) {
      navIndicator.offsetHeight; // paksa reflow agar snap instan
      navIndicator.classList.remove("is-snapping");
    }
  }

  function closeMobileMenu() {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove("is-open");
    navToggle.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const willOpen = !navMenu.classList.contains("is-open");
      navMenu.classList.toggle("is-open", willOpen);
      navToggle.classList.toggle("is-open", willOpen);
      navToggle.setAttribute("aria-expanded", String(willOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });
  }

  function updateOnScroll(snapIndicator = false) {
    scrollTicking = false;

    const y = window.scrollY;
    if (navbar) {
      navbar.classList.toggle("scrolled", y > 12);
    }

    if (progressBar) {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const ratio = Math.min(Math.max(y / maxScroll, 0), 1);
      progressBar.style.transform = `scaleX(${ratio})`;
    }

    let targetId = sections[0] ? sections[0].id : "";
    const scrollPos = y + 130;

    sections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop) {
        targetId = sec.id;
      }
    });

    if (
      sections.length > 0 &&
      window.innerHeight + y >= document.documentElement.scrollHeight - 10
    ) {
      targetId = sections[sections.length - 1].id;
    }

    if (targetId !== currentActiveId || snapIndicator) {
      currentActiveId = targetId;
      let activeEl = null;

      navLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${targetId}`;
        link.classList.toggle("active", isActive);
        if (isActive) activeEl = link;
      });

      moveNavIndicator(activeEl, !snapIndicator);
    }
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(() => updateOnScroll(false));
      }
    },
    { passive: true }
  );

  window.addEventListener("resize", () => {
    if (window.innerWidth > 680) {
      closeMobileMenu();
    }
    updateOnScroll(true);
  });

  window.addEventListener("load", () => updateOnScroll(true));
  updateOnScroll(true);
}

/* 4. Subtle 3D Tilt & Soft Glare pada kartu profil (desktop only) */
function initHeroTilt() {
  const card = document.getElementById("tiltCard");
  if (!card || !FINE_POINTER || REDUCED_MOTION) return;

  const maxRotate = 4; // derajat kecil agar tetap elegan
  let rafId = null;

  card.addEventListener("mousemove", (e) => {
    if (rafId) cancelAnimationFrame(rafId);

    rafId = requestAnimationFrame(() => {
      const rect = card.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width;
      const relY = (e.clientY - rect.top) / rect.height;

      const rotateY = (relX - 0.5) * (maxRotate * 2);
      const rotateX = (0.5 - relY) * (maxRotate * 2);

      card.classList.add("is-tilting");
      card.style.setProperty("--glare-x", `${(relX * 100).toFixed(1)}%`);
      card.style.setProperty("--glare-y", `${(relY * 100).toFixed(1)}%`);
      card.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    });
  });

  card.addEventListener("mouseleave", () => {
    if (rafId) cancelAnimationFrame(rafId);
    card.classList.remove("is-tilting");
    card.style.transform = "";
  });
}

/* 5. Efek magnetik super halus pada tombol utama Hero */
function initMagneticButtons() {
  if (!FINE_POINTER || REDUCED_MOTION) return;

  const buttons = Array.from(document.querySelectorAll(".btn-magnetic"));
  buttons.forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const offsetX = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
      const offsetY = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
      btn.style.transform = `translate3d(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px, 0)`;
    });

    const reset = () => {
      btn.style.transform = "";
    };

    btn.addEventListener("mouseleave", reset);
    btn.addEventListener("blur", reset);
  });
}

/* 6. Helper kapsul filter geser (dipakai Proyek & Pengalaman) */
function createSlidingFilter(container, onChange) {
  if (!container) return;

  const buttons = Array.from(container.querySelectorAll(".filter-btn"));
  if (buttons.length === 0) return;

  const indicator = document.createElement("span");
  indicator.className = "filter-indicator";
  indicator.setAttribute("aria-hidden", "true");
  container.prepend(indicator);

  function moveTo(btn, animate = true) {
    if (!btn) return;
    if (!animate) {
      indicator.classList.add("is-snapping");
    }

    indicator.style.width = `${btn.offsetWidth}px`;
    indicator.style.height = `${btn.offsetHeight}px`;
    indicator.style.transform = `translate3d(${btn.offsetLeft}px, ${btn.offsetTop}px, 0)`;
    container.classList.add("has-indicator");

    if (!animate) {
      indicator.offsetHeight;
      indicator.classList.remove("is-snapping");
    }
  }

  let activeBtn = buttons.find((b) => b.classList.contains("active")) || buttons[0];

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn === activeBtn) return;
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeBtn = btn;
      moveTo(btn, true);
      onChange(btn.dataset.filter || "semua");
    });
  });

  window.addEventListener("resize", () => moveTo(activeBtn, false));
  window.addEventListener("load", () => moveTo(activeBtn, false));
  requestAnimationFrame(() => moveTo(activeBtn, false));
}

/* Helper memicu animasi masuk kartu saat container terlihat di layar */
function observeCardEntrance(container, cardSelector, onEnter) {
  if (!("IntersectionObserver" in window) || REDUCED_MOTION) {
    onEnter();
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const cards = container.querySelectorAll(cardSelector);
        cards.forEach((card, index) => {
          card.style.setProperty("--card-delay", `${index * 65}ms`);
          card.classList.remove("card-pending");
          card.classList.add("card-enter");
        });
        onEnter();
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.06 }
  );

  observer.observe(container);
}

/* 7. Proyek: render kartu, filter geser, animasi stagger, & modal detail */
function initProjects() {
  const grid = document.getElementById("projectGrid");
  const filterWrap = document.getElementById("projectFilters");
  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalTag = document.getElementById("modalTag");
  const modalPeriod = document.getElementById("modalPeriod");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalRole = document.getElementById("modalRole");
  const modalTools = document.getElementById("modalTools");

  if (!grid) return;

  let lastFocusedEl = null;
  let hasEntered = REDUCED_MOTION || !("IntersectionObserver" in window);

  function renderCards(filter, animateNow = false) {
    grid.innerHTML = "";

    const filtered =
      filter === "semua"
        ? PROJECTS
        : PROJECTS.filter((item) => item.category === filter);

    filtered.forEach((item, index) => {
      const card = document.createElement("article");
      card.className = "project-card";

      if (animateNow) {
        card.style.setProperty("--card-delay", `${index * 60}ms`);
        card.classList.add("card-enter");
      } else if (!hasEntered) {
        card.classList.add("card-pending");
      }

      const cover = document.createElement("div");
      cover.className = "project-cover";

      if (item.image) {
        const img = document.createElement("img");
        img.src = item.image;
        img.alt = `Pratinjau proyek ${item.title}`;
        cover.appendChild(img);
      } else {
        cover.innerHTML = COVER_SVGS[item.category] || COVER_SVGS.desain;
      }

      const body = document.createElement("div");
      body.className = "project-body";

      const top = document.createElement("div");
      top.className = "project-card-top";

      const tag = document.createElement("span");
      tag.className = "project-tag";
      tag.textContent = item.categoryLabel;

      const period = document.createElement("span");
      period.className = "project-period";
      period.textContent = item.period;

      top.append(tag, period);

      const title = document.createElement("h3");
      title.className = "project-title";
      title.textContent = item.title;

      const summary = document.createElement("p");
      summary.className = "project-summary";
      summary.textContent = item.summary;

      const footer = document.createElement("div");
      footer.className = "project-footer";

      const toolsMini = document.createElement("span");
      toolsMini.className = "project-tools-mini";
      toolsMini.textContent = item.tools.slice(0, 2).join(" • ");

      const detailBtn = document.createElement("button");
      detailBtn.type = "button";
      detailBtn.className = "btn-link";
      detailBtn.innerHTML = `Lihat Detail <span class="btn-arrow" aria-hidden="true">&rarr;</span>`;
      detailBtn.addEventListener("click", () => openModal(item, detailBtn));

      footer.append(toolsMini, detailBtn);
      body.append(top, title, summary, footer);
      card.append(cover, body);
      grid.appendChild(card);
    });
  }

  function openModal(item, triggerEl) {
    if (!modal) return;
    lastFocusedEl = triggerEl || null;

    modalTag.textContent = item.categoryLabel;
    modalPeriod.textContent = item.period;
    modalTitle.textContent = item.title;
    modalDesc.textContent = item.description;
    modalRole.textContent = item.role;

    modalTools.innerHTML = "";
    item.tools.forEach((tool) => {
      const chip = document.createElement("span");
      chip.textContent = tool;
      modalTools.appendChild(chip);
    });

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (modalClose) modalClose.focus();
  }

  function closeModal() {
    if (!modal || !modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedEl) lastFocusedEl.focus();
  }

  renderCards("semua", false);
  observeCardEntrance(grid, ".project-card", () => {
    hasEntered = true;
  });

  createSlidingFilter(filterWrap, (filter) => {
    hasEntered = true;
    renderCards(filter, true);
  });

  if (modal && modalClose) {
    modalClose.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }
}

/* 8. Pengalaman: render kartu, filter geser & animasi stagger */
function initExperiences() {
  const list = document.getElementById("expList");
  const filterWrap = document.getElementById("expFilters");
  if (!list) return;

  let hasEntered = REDUCED_MOTION || !("IntersectionObserver" in window);

  function renderExperiences(filter, animateNow = false) {
    list.innerHTML = "";

    const filtered =
      filter === "semua"
        ? EXPERIENCES
        : EXPERIENCES.filter((item) => item.type === filter);

    filtered.forEach((item, index) => {
      const card = document.createElement("article");
      card.className = "exp-card";

      if (animateNow) {
        card.style.setProperty("--card-delay", `${index * 55}ms`);
        card.classList.add("card-enter");
      } else if (!hasEntered) {
        card.classList.add("card-pending");
      }

      const head = document.createElement("div");
      head.className = "exp-head";

      const badge = document.createElement("span");
      badge.className = "exp-badge";
      badge.dataset.type = item.type;
      badge.textContent = item.typeLabel;

      const period = document.createElement("span");
      period.className = "exp-period";
      period.textContent = item.period;

      head.append(badge, period);

      const title = document.createElement("h3");
      title.className = "exp-title";
      title.textContent = item.title;

      const subtitle = document.createElement("p");
      subtitle.className = "exp-subtitle";
      subtitle.textContent = item.subtitle;

      const desc = document.createElement("p");
      desc.className = "exp-desc";
      desc.textContent = item.description;

      const tags = document.createElement("div");
      tags.className = "exp-tags";
      item.tags.forEach((label) => {
        const chip = document.createElement("span");
        chip.textContent = label;
        tags.appendChild(chip);
      });

      card.append(head, title, subtitle, desc, tags);
      list.appendChild(card);
    });
  }

  renderExperiences("semua", false);
  observeCardEntrance(list, ".exp-card", () => {
    hasEntered = true;
  });

  createSlidingFilter(filterWrap, (filter) => {
    hasEntered = true;
    renderExperiences(filter, true);
  });
}

/* 9. Animasi scroll reveal & skill bar (scaleX GPU-accelerated) */
function initScrollReveal() {
  const reveals = Array.from(document.querySelectorAll(".reveal"));
  const skillFills = Array.from(document.querySelectorAll(".skill-fill"));

  if (!("IntersectionObserver" in window) || REDUCED_MOTION) {
    reveals.forEach((el) => el.classList.add("is-visible"));
    skillFills.forEach((bar) => {
      bar.style.transform = `scaleX(${Number(bar.dataset.level || 0) / 100})`;
    });
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.08 }
  );

  reveals.forEach((el) => revealObserver.observe(el));

  const skillObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const bar = entry.target;
        const scale = Math.min(Math.max(Number(bar.dataset.level || 0) / 100, 0), 1);
        bar.style.transform = `scaleX(${scale})`;
        observer.unobserve(bar);
      });
    },
    { threshold: 0.25 }
  );

  skillFills.forEach((bar) => skillObserver.observe(bar));
}

/* 10. Toast & salin email */
let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("is-visible");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2600);
}

function copyTextFallback(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const ok = document.execCommand("copy");
  document.body.removeChild(textarea);
  return ok;
}

function initCopyEmail() {
  const copyBtn = document.getElementById("copyEmailBtn");
  const emailEl = document.getElementById("emailText");
  if (!copyBtn || !emailEl) return;

  copyBtn.addEventListener("click", async () => {
    const email = emailEl.textContent.trim();

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(email);
        showToast("Email berhasil disalin!");
        return;
      } catch {
        /* Lanjut ke fallback */
      }
    }

    const copied = copyTextFallback(email);
    showToast(copied ? "Email berhasil disalin!" : "Salin manual: " + email);
  });
}

/* 11. Validasi form kontak (simulasi sisi klien) */
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const nameInput = document.getElementById("nameInput");
  const emailInput = document.getElementById("emailInput");
  const messageInput = document.getElementById("messageInput");
  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const messageError = document.getElementById("messageError");
  const statusEl = document.getElementById("formStatus");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setError(input, errorEl, msg) {
    input.classList.toggle("is-invalid", Boolean(msg));
    errorEl.textContent = msg;
  }

  [
    [nameInput, nameError],
    [emailInput, emailError],
    [messageInput, messageError]
  ].forEach(([input, errorEl]) => {
    input.addEventListener("input", () => {
      setError(input, errorEl, "");
      if (statusEl.classList.contains("is-success")) {
        statusEl.classList.remove("is-success");
        statusEl.textContent = "";
      }
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const messageVal = messageInput.value.trim();

    let isValid = true;

    if (nameVal.length < 2) {
      setError(nameInput, nameError, "Masukkan nama minimal 2 karakter.");
      isValid = false;
    } else {
      setError(nameInput, nameError, "");
    }

    if (!emailPattern.test(emailVal)) {
      setError(emailInput, emailError, "Format email belum valid.");
      isValid = false;
    } else {
      setError(emailInput, emailError, "");
    }

    if (messageVal.length < 10) {
      setError(messageInput, messageError, "Pesan minimal 10 karakter.");
      isValid = false;
    } else {
      setError(messageInput, messageError, "");
    }

    if (!isValid) return;

    statusEl.textContent = `Terima kasih, ${nameVal}! Pesanmu berhasil lolos validasi (mode demo).`;
    statusEl.classList.add("is-success");
    form.reset();
  });
}
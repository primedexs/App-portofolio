/* ===== DATA (ganti sesuai CV dan dokumentasi) ===== */
const CV_URL = "https://files.catbox.moe/qt8saa.png";

const principles = [
  { icon: "users", title: "Belajar bareng", desc: "Kita akan mendapatkan hal baru dengan belajar bareng-bareng" },
  { icon: "star", title: "Karakter", desc: "Nilai akhlak dan kepedulian diselipin di tiap materi, nggak dipisah jadi pelajaran sendiri." },
  { icon: "compass", title: "Arah", desc: "Tiap pembelajaran punya tujuan yang jelas, biar hasilnya bisa dilihat dan terus diperbaiki." }
];

const timeline = [
  { tag: "Pendidikan", title: "Sarjana Pendidikan (S.Pd)", desc: "Program pengembangan pendidikan keagamaan dan umum." },
  { tag: "Jejak pendidikan", title: "Institut Agama Islam Dar Aswaja", desc: "Saya Menyelesaikan nya dalam waktu 4 tahun, Tahun 2021-2025." },
  { tag: "Organisasi", title: "PMII (Pergerakan Mahasiswa Islam Indonesia)", desc: "Berperan Aktif dalam kegiatan organisasi, baik di tingkat kampus maupun masyarakat, serta mengembangkan pemahaman keislaman dan wawasan kebangsaan." }
];

const focus = [
  { label: "Kurikulum", icon: "book" },
  { label: "Karakter", icon: "heart" },
  { label: "Penilaian", icon: "chart" },
  { label: "Digital", icon: "monitor" }
];

const skills = [
  "Pengembangan Kurikulum",
  "Perencanaan Pembelajaran",
  "Pendidikan Karakter",
  "Pembelajaran Berbasis Digital",
  "Penilaian Hasil Belajar",
  "Manajemen Kelas",
  "Pembinaan Keagamaan",
  "Literasi dan Numerasi"
];

const awards = [
  { title: "Sertifikat", info: "Sertifikat Perizinan · 2023", image: "https://files.catbox.moe/4k7dfg.png" },
  { title: "Nama penghargaan", info: "Tahun · Penyelenggara", image: "" },
  { title: "Nama penghargaan", info: "Tahun · Penyelenggara", image: "" },
  { title: "Nama penghargaan", info: "Tahun · Penyelenggara", image: "" }
];

const marqueeWords = [
  "Pendidikan Keagamaan",
  "Pengembangan Kurikulum",
  "Pembelajaran Digital",
  "Karakter",
  "Literasi & Numerasi"
];

/* ===== IKON ===== */
const ICONS = {
  book: '<path d="M3 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H3z"/><path d="M21 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/>',
  heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
  chart: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>'
};

const svgIcon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;

/* ===== FUNGSI BANTU: pecah judul per kata untuk animasi ===== */
function splitWords(el) {
  const text = el.textContent.trim();
  el.setAttribute("aria-label", text);
  el.innerHTML = text
    .split(/\s+/)
    .map((word, i) => `<span class="w" aria-hidden="true"><span style="--i: ${i}">${word}</span></span>`)
    .join(" ");
}

/* ===== RENDER ===== */
document.getElementById("marquee-track").innerHTML = [...marqueeWords, ...marqueeWords]
  .map((w) => `<span>${w}</span>`)
  .join("");

document.getElementById("principle-grid").innerHTML = principles
  .map((p) => `
    <article class="principle">
      <span class="principle-icon">${svgIcon(p.icon)}</span>
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
    </article>
  `)
  .join("");

document.getElementById("focus-row").innerHTML = focus
  .map((f) => `
    <div class="focus">
      <span class="focus-icon">${svgIcon(f.icon)}</span>
      <span>${f.label}</span>
    </div>
  `)
  .join("");

document.getElementById("skill-list").innerHTML = skills
  .map((s) => `<span>${s}</span>`)
  .join("");

document.getElementById("timeline").innerHTML = timeline
  .map((t) => `
    <article class="tl-item">
      <span class="tl-tag">${t.tag}</span>
      <h3>${t.title}</h3>
      <p>${t.desc}</p>
    </article>
  `)
  .join("");

document.getElementById("award-grid").innerHTML = awards
  .map((a) => `
    <article class="poster"${a.image ? ` data-full="${a.image}" data-title="${a.title}"` : ""}>
      <div class="poster-img">
        ${a.image ? `<img src="${a.image}" alt="${a.title}">` : "<span>Belum Upload</span>"}
      </div>
      <div class="poster-info">
        <h3>${a.title}</h3>
        <p>${a.info}</p>
      </div>
    </article>
  `)
  .join("");

/* Judul hero dan judul bagian dipecah per kata */
splitWords(document.querySelector(".hero h1"));
document.querySelectorAll(".title-row h2").forEach((h2) => splitWords(h2));

/* Kemunculan bertahap untuk setiap item dalam daftar */
document.querySelectorAll("[data-stagger]").forEach((group) => {
  [...group.children].forEach((child, i) => {
    child.classList.add("reveal");
    child.style.setProperty("--i", i);
  });
});

/* ===== ANIMASI PEMBUKA: huruf naik, hitungan 0-100%, lalu tirai naik ===== */
const loader = document.getElementById("loader");
const loaderTitle = document.getElementById("loader-title");
const countEl = document.getElementById("loader-count");
const barEl = document.getElementById("loader-bar");

loaderTitle.innerHTML = "PORTOFOLIO"
  .split("")
  .map((ch, i) => `<span class="ch"><span style="--i: ${i}">${ch}</span></span>`)
  .join("");

/* Ukuran judul loading menyesuaikan lebar layar, jadi tidak keluar layar.
   Angka 0.84 bisa diubah: makin kecil, makin kecil tulisannya. */
function fitTitle() {
  loaderTitle.style.fontSize = "100px";
  const textWidth = loaderTitle.getBoundingClientRect().width;
  if (!textWidth) return;
  const target = document.documentElement.clientWidth * 0.84;
  loaderTitle.style.fontSize = `${Math.min((target / textWidth) * 100, 130)}px`;
}
fitTitle();
window.addEventListener("resize", fitTitle);
if (document.fonts) document.fonts.ready.then(fitTitle);

let loaderDone = false;
function finishLoader() {
  if (loaderDone) return;
  loaderDone = true;
  loader.classList.add("exit");
  document.body.classList.add("ready");
  setTimeout(() => { loader.hidden = true; }, 1100);
}

/* Hitungan memakai timer biasa, jadi tidak bergantung pada animasi browser */
const LOAD_MS = 2000;
const loadStart = Date.now();
const counter = setInterval(() => {
  const t = Math.min((Date.now() - loadStart) / LOAD_MS, 1);
  const eased = 1 - Math.pow(1 - t, 3);
  countEl.textContent = `${Math.round(eased * 100)}%`;
  barEl.style.transform = `scaleX(${eased})`;
  if (t >= 1) {
    clearInterval(counter);
    setTimeout(finishLoader, 300);
  }
}, 30);

/* Pengaman: loader pasti selesai paling lambat 3 detik */
setTimeout(finishLoader, 3000);

/* ===== MODAL LIHAT GAMBAR (CV & dokumentasi) ===== */
const viewModal = document.getElementById("view-modal");
const viewImg = document.getElementById("view-img");
const viewLabel = document.getElementById("view-label");
const viewLink = document.getElementById("view-link");

function openView(src, label) {
  viewImg.src = src;
  viewLabel.textContent = label;
  viewLink.href = src;
  viewModal.showModal();
}

document.getElementById("open-cv").addEventListener("click", () => openView(CV_URL, "Curriculum Vitae"));
document.getElementById("award-grid").addEventListener("click", (e) => {
  const card = e.target.closest("[data-full]");
  if (card) openView(card.dataset.full, card.dataset.title);
});
document.getElementById("view-close").addEventListener("click", () => viewModal.close());
viewModal.addEventListener("click", (e) => {
  if (e.target === viewModal) viewModal.close();
});

/* ===== SOROTAN KURSOR (khusus layar dengan mouse) ===== */
const spot = document.getElementById("spot");
if (window.matchMedia("(hover: hover)").matches) {
  window.addEventListener("pointermove", (e) => {
    spot.style.left = `${e.clientX}px`;
    spot.style.top = `${e.clientY}px`;
  }, { passive: true });
}

/* ===== ANIMASI SAAT SCROLL ===== */
const revealIO = new IntersectionObserver((entries, io) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("show");
    io.unobserve(entry.target);
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach((el) => revealIO.observe(el));

/* ===== NAVBAR, GARIS PROGRES, MENU ===== */
const header = document.querySelector(".navbar");
const progress = document.getElementById("progress");
const menuBtn = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 40);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = max > 0 ? `${(window.scrollY / max) * 100}%` : "0%";
}, { passive: true });

menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

/* ===== MENU MENYOROT BAGIAN YANG SEDANG DIBUKA ===== */
const sectionIO = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.querySelectorAll("a").forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-45% 0px -50% 0px" });

document.querySelectorAll("main section[id]").forEach((section) => sectionIO.observe(section));

document.getElementById("year").textContent = new Date().getFullYear();

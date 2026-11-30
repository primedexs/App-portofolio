/* ===== DATA (ganti sesuai CV dan dokumentasi) ===== */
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

const focus = [
  { label: "Kurikulum", icon: "book" },
  { label: "Karakter", icon: "heart" },
  { label: "Penilaian", icon: "chart" },
  { label: "Digital", icon: "monitor" }
];

const awards = [
  { title: "Nama penghargaan", info: "Tahun · Penyelenggara", image: "https://files.catbox.moe/4k7dfg.png" },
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
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>'
};

/* ===== RENDER ===== */
document.getElementById("marquee-track").innerHTML = [...marqueeWords, ...marqueeWords]
  .map((w) => `<span>${w}</span>`)
  .join("");

document.getElementById("focus-row").innerHTML = focus
  .map((f) => `
    <div class="focus">
      <span class="focus-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[f.icon]}</svg>
      </span>
      <span>${f.label}</span>
    </div>
  `)
  .join("");

document.getElementById("skill-list").innerHTML = skills
  .map((s) => `<span>${s}</span>`)
  .join("");

document.getElementById("award-grid").innerHTML = awards
  .map((a) => `
    <article class="poster">
      <div class="poster-img">
        ${a.image ? `<img src="${a.image}" alt="${a.title}">` : "<span>Dokumentasi menyusul</span>"}
      </div>
      <div class="poster-info">
        <h3>${a.title}</h3>
        <p>${a.info}</p>
      </div>
    </article>
  `)
  .join("");

/* Kemunculan bertahap untuk setiap item dalam daftar */
document.querySelectorAll("[data-stagger]").forEach((group) => {
  [...group.children].forEach((child, i) => {
    child.classList.add("reveal");
    child.style.setProperty("--i", i);
  });
});

/* ===== ANIMASI PEMBUKA ===== */
const loader = document.getElementById("loader");
document.getElementById("loader-title").innerHTML = "PORTOFOLIO"
  .split("")
  .map((ch, i) => `<span style="animation-delay: ${(i * 0.06).toFixed(2)}s">${ch}</span>`)
  .join("");

setTimeout(() => {
  loader.classList.add("hide");
  document.body.classList.add("ready");
}, 2000);

/* ===== CV MODAL ===== */
const cvModal = document.getElementById("cv-modal");
document.getElementById("open-cv").addEventListener("click", () => cvModal.showModal());
document.getElementById("cv-close").addEventListener("click", () => cvModal.close());
cvModal.addEventListener("click", (e) => {
  if (e.target === cvModal) cvModal.close();
});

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

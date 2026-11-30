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

const awards = [
  { title: "Nama penghargaan", info: "Tahun · Penyelenggara", image: "" },
  { title: "Nama penghargaan", info: "Tahun · Penyelenggara", image: "" },
  { title: "Nama penghargaan", info: "Tahun · Penyelenggara", image: "" }
];

/* ===== RENDER ===== */
document.getElementById("skill-list").innerHTML = skills
  .map((s) => `<li>${s}</li>`)
  .join("");

document.getElementById("award-grid").innerHTML = awards
  .map((a) => `
    <article class="award">
      <div class="award-img">
        ${a.image ? `<img src="${a.image}" alt="${a.title}">` : "<span>Dokumentasi menyusul</span>"}
      </div>
      <div class="award-body">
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

/* ===== KARTU FOTO IKUT KURSOR (khusus layar dengan mouse) ===== */
const photoCard = document.getElementById("photo-card");
if (window.matchMedia("(hover: hover)").matches) {
  photoCard.addEventListener("mousemove", (e) => {
    const r = photoCard.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    photoCard.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg)`;
  });
  photoCard.addEventListener("mouseleave", () => {
    photoCard.style.transform = "";
  });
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

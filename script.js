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

/* ===== NAVBAR ===== */
const header = document.querySelector(".navbar");
const menuBtn = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 40);
});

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

document.getElementById("year").textContent = new Date().getFullYear();1

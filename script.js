/* ===== DATA: ganti dengan aplikasi kamu ===== */
const apps = [
  {
    name: "Catatan Kas",
    category: "Keuangan",
    platform: ["Android"],
    summary: "Catat pemasukan dan pengeluaran harian, lengkap dengan ringkasan bulanan.",
    features: [
      "Pencatatan transaksi dengan kategori",
      "Ringkasan saldo harian dan bulanan",
      "Grafik pengeluaran per kategori"
    ],
    tech: ["Kotlin", "Jetpack Compose", "Room"],
    link: "#"
  },
  {
    name: "Jadwal Kuliah",
    category: "Produktivitas",
    platform: ["Android", "iOS"],
    summary: "Atur jadwal kuliah dan tugas dalam satu tampilan, dengan pengingat otomatis.",
    features: [
      "Jadwal mingguan yang mudah dibaca",
      "Pengingat sebelum kelas dan tenggat tugas",
      "Daftar tugas lengkap dengan status"
    ],
    tech: ["Flutter", "Firebase"],
    link: "#"
  },
  {
    name: "Stok Toko",
    category: "Bisnis",
    platform: ["Web"],
    summary: "Dashboard stok untuk toko kecil, dengan notifikasi saat stok mulai menipis.",
    features: [
      "Kelola barang masuk dan keluar",
      "Notifikasi saat stok menipis",
      "Ekspor laporan ke Excel"
    ],
    tech: ["React", "Node.js", "PostgreSQL"],
    link: "#"
  },
  {
    name: "Resep Harian",
    category: "Gaya Hidup",
    platform: ["Android", "iOS"],
    summary: "Kumpulan resep rumahan dengan daftar belanja otomatis dan timer memasak.",
    features: [
      "Cari resep berdasarkan bahan",
      "Daftar belanja otomatis",
      "Timer memasak bawaan"
    ],
    tech: ["Flutter", "SQLite"],
    link: "#"
  }
];

/* ===== RENDER DAFTAR APLIKASI ===== */
const grid = document.getElementById("app-grid");
const filterBtns = document.querySelectorAll(".filter");
const modal = document.getElementById("app-modal");

function renderApps(filter = "Semua") {
  const list = filter === "Semua" ? apps : apps.filter((app) => app.platform.includes(filter));

  grid.innerHTML = list.map((app) => `
    <div class="reveal">
      <article class="app-card">
        <div class="app-top">
          <span class="app-cat">${app.category}</span>
          <span class="app-platform">${app.platform.join(" · ")}</span>
        </div>
        <h3>${app.name}</h3>
        <p>${app.summary}</p>
        <div class="app-actions">
          <button class="detail-btn" data-id="${apps.indexOf(app)}">Lihat detail</button>
          <a href="${app.link}" target="_blank" rel="noopener">Buka ↗</a>
        </div>
      </article>
    </div>
  `).join("");

  observeReveal(grid);
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderApps(btn.dataset.filter);
  });
});

grid.addEventListener("click", (e) => {
  const btn = e.target.closest(".detail-btn");
  if (btn) openModal(apps[btn.dataset.id]);
});

/* ===== MODAL DETAIL ===== */
function openModal(app) {
  document.getElementById("m-cat").textContent = app.category;
  document.getElementById("m-name").textContent = app.name;
  document.getElementById("m-platform").textContent = app.platform.join(" · ");
  document.getElementById("m-desc").textContent = app.summary;
  document.getElementById("m-features").innerHTML = app.features.map((f) => `<li>${f}</li>`).join("");
  document.getElementById("m-tech").innerHTML = app.tech.map((t) => `<span>${t}</span>`).join("");
  document.getElementById("m-link").href = app.link;
  modal.showModal();
}

document.getElementById("m-close").addEventListener("click", () => modal.close());
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.close();
});

/* ===== KEAHLIAN (otomatis dari data aplikasi) ===== */
const skills = [...new Set(apps.flatMap((app) => app.tech))];
document.getElementById("skill-list").innerHTML = skills.map((s) => `<span>${s}</span>`).join("");

/* ===== STATISTIK (otomatis dari data aplikasi) ===== */
document.querySelector('[data-stat="apps"]').dataset.target = apps.length;
document.querySelector('[data-stat="platform"]').dataset.target = new Set(apps.flatMap((app) => app.platform)).size;
document.querySelector('[data-stat="kategori"]').dataset.target = new Set(apps.map((app) => app.category)).size;

function countUp(el) {
  const target = Number(el.dataset.target);
  const step = Math.max(1, Math.ceil(target / 30));
  let current = 0;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = current;
    if (current === target) clearInterval(timer);
  }, 40);
}

const countIO = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    countUp(entry.target);
    countIO.unobserve(entry.target);
  });
}, { threshold: 0.5 });
document.querySelectorAll(".num").forEach((el) => countIO.observe(el));

/* ===== ANIMASI SAAT SCROLL ===== */
const revealIO = new IntersectionObserver((entries, io) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("show");
    io.unobserve(entry.target);
  });
}, { threshold: 0.15 });

function observeReveal(root = document) {
  root.querySelectorAll(".reveal:not(.show)").forEach((el) => revealIO.observe(el));
}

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

/* ===== INIT ===== */
renderApps();
observeReveal();
document.getElementById("year").textContent = new Date().getFullYear();

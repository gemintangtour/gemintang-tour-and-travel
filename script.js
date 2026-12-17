// ====== PENGATURAN ======
// Ganti dengan nomor WhatsApp Anda (format internasional, tanpa + dan tanpa spasi)
const WHATSAPP_NUMBER = "6287709877169";

// ====== Navbar: efek scroll & menu mobile ======
const navbar = document.getElementById("navbar");
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
});

navToggle.addEventListener("click", () => navMenu.classList.toggle("open"));
navMenu.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => navMenu.classList.remove("open"))
);

// ====== Filter paket wisata ======
const filters = document.querySelectorAll(".filter");
const packages = document.querySelectorAll(".package");

filters.forEach((btn) => {
  btn.addEventListener("click", () => {
    filters.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const kategori = btn.dataset.filter;
    packages.forEach((p) => {
      p.classList.toggle("hide", kategori !== "all" && p.dataset.category !== kategori);
    });
  });
});

// ====== Tombol "Pesan" mengisi kolom paket di formulir ======
document.querySelectorAll("[data-paket]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.getElementById("paket").value = btn.dataset.paket;
  });
});

// ====== Formulir -> WhatsApp ======
const form = document.getElementById("contactForm");
const note = document.getElementById("formNote");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nama = document.getElementById("nama").value.trim();
  const paket = document.getElementById("paket").value.trim();
  const jumlah = document.getElementById("jumlah").value;
  const pesan = document.getElementById("pesan").value.trim();

  if (!nama) {
    note.textContent = "Mohon isi nama Anda terlebih dahulu.";
    return;
  }
  note.textContent = "";

  const teks =
    `Halo Gemintang Tour and Travel,\n\n` +
    `Nama: ${nama}\n` +
    `Paket/Tujuan: ${paket || "-"}\n` +
    `Jumlah peserta: ${jumlah}\n` +
    `Pesan: ${pesan || "-"}`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(teks)}`, "_blank");
});

// ====== Tombol WhatsApp mengambang ======
document.getElementById("waFloat").href =
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Halo Gemintang Tour and Travel, saya ingin bertanya tentang paket wisata.")}`;

// ====== Hitung angka statistik ======
const counters = document.querySelectorAll("[data-count]");
const countObserver = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = +el.dataset.count;
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 60));
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        el.textContent = current.toLocaleString("id-ID") + (target >= 100 ? "+" : "");
      }, 25);
      obs.unobserve(el);
    });
  },
  { threshold: 0.6 }
);
counters.forEach((c) => countObserver.observe(c));

// ====== Animasi muncul saat scroll ======
document.querySelectorAll(".card, .section-title, .why-card").forEach((el) => el.classList.add("reveal"));
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// ====== Tahun otomatis di footer ======
document.getElementById("year").textContent = new Date().getFullYear();

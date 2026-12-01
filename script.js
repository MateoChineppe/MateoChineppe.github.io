// Año actual en el pie de página
document.getElementById("year").textContent = new Date().getFullYear();

// Menú para celular
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", false);
  })
);

// Filtros de proyectos
const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".card");
filters.forEach((btn) =>
  btn.addEventListener("click", () => {
    filters.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const f = btn.dataset.filter;
    cards.forEach((card) => {
      card.classList.toggle("hidden", f !== "todos" && card.dataset.category !== f);
    });
  })
);

// Vista ampliada de logos
const tiles = [...document.querySelectorAll(".logo-tile")];
const lb = document.getElementById("lightbox");
let lbIndex = 0;
function showLogo(i) {
  lbIndex = (i + tiles.length) % tiles.length;
  const t = tiles[lbIndex];
  const img = document.getElementById("lb-img");
  img.src = t.dataset.full;
  img.alt = t.querySelector("img").alt;
  document.getElementById("lb-name").textContent = t.dataset.name;
  document.getElementById("lb-rubro").textContent = t.dataset.rubro;
}
if (lb && tiles.length) {
  tiles.forEach((t, i) => t.addEventListener("click", () => { showLogo(i); lb.showModal(); }));
  lb.querySelector(".lb-prev").addEventListener("click", () => showLogo(lbIndex - 1));
  lb.querySelector(".lb-next").addEventListener("click", () => showLogo(lbIndex + 1));
  lb.querySelector(".lb-close").addEventListener("click", () => lb.close());
  // cerrar tocando el fondo
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
  lb.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") showLogo(lbIndex - 1);
    if (e.key === "ArrowRight") showLogo(lbIndex + 1);
  });
  // deslizar en el celular
  let x0 = null;
  lb.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) showLogo(lbIndex + (dx < 0 ? 1 : -1));
    x0 = null;
  });
}

// Animación al aparecer en pantalla
const revealEls = document.querySelectorAll(".section-title, .section-sub, .card, .logo-tile, .service, .about-grid, .contact > *");
revealEls.forEach((el) => el.classList.add("reveal"));
const observer = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        observer.unobserve(e.target);
      }
    }),
  { threshold: 0.12 }
);
revealEls.forEach((el) => observer.observe(el));

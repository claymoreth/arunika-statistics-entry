// Bootstrap ARUNIKA: satu state global, hash router, render ulang chart saat tahun berubah.
import { renderHome, renderEconomy, renderPeople, renderLabour, renderArchive } from "./views.js";

export const state = { year: 2025, route: "/" };

const app = document.getElementById("app");
const nav = document.getElementById("site-nav");
const menuToggle = document.getElementById("menu-toggle");

const ROUTES = {
  "/": renderHome,
  "/economy": renderEconomy,
  "/people": renderPeople,
  "/labour": renderLabour,
  "/archive": renderArchive
};

function currentRoute() {
  const hash = window.location.hash.replace(/^#/, "") || "/";
  const path = hash.split("?")[0];
  return ROUTES[path] ? path : "/";
}

function markActiveNav(route) {
  nav.querySelectorAll("a").forEach((a) => {
    a.classList.toggle("active", a.dataset.route === route);
  });
}

function bindYearSelect() {
  const sel = document.getElementById("year-select");
  if (!sel) return;
  sel.addEventListener("change", () => {
    const y = Number(sel.value);
    if (Number.isInteger(y)) {
      state.year = y;
      renderCharts(state.year);
    }
  });
}

function bindArchiveSearch() {
  const input = document.getElementById("archive-search");
  const body = document.getElementById("archive-body");
  const count = document.getElementById("archive-count");
  const empty = document.getElementById("archive-empty");
  if (!input || !body) return;
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    let shown = 0;
    body.querySelectorAll("tr").forEach((tr) => {
      const match = q === "" || tr.textContent.toLowerCase().includes(q);
      tr.style.display = match ? "" : "none";
      if (match) shown += 1;
    });
    if (count) count.textContent = String(shown);
    if (empty) empty.hidden = shown !== 0;
  });
}

export function renderCharts(year) {
  // Menggambar ulang seluruh halaman dari state — semua chart ikut tahun baru,
  // tanpa lompat ke atas halaman.
  state.year = year;
  render(false);
}

export function render(scrollToTop = true) {
  const route = currentRoute();
  state.route = route;
  const fn = ROUTES[route];
  app.innerHTML = fn(state);
  markActiveNav(route);
  bindYearSelect();
  bindArchiveSearch();
  if (scrollToTop) window.scrollTo(0, 0);
}

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
}

window.addEventListener("hashchange", render);
render();

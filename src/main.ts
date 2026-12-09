import "./style.css";

const button = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
const menu = document.querySelector<HTMLElement>("#navigation");
if (button && menu) {
  const close = () => {
    button.setAttribute("aria-expanded", "false");
    menu.classList.remove("is-open");
  };
  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("is-open", open);
  });
  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      button.getAttribute("aria-expanded") === "true"
    ) {
      close();
      button.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (
      event.target instanceof Node &&
      !menu.contains(event.target) &&
      !button.contains(event.target)
    )
      close();
  });
  matchMedia("(min-width: 801px)").addEventListener("change", close);
}

const root = document.documentElement;
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const motionToggle = document.querySelector<HTMLButtonElement>(
  "[data-motion-toggle]",
);
let paused = false;
try {
  paused = localStorage.getItem("artecruz-motion-paused") === "true";
} catch {
  /* Preferência continua válida nesta página. */
}
function updateMotion() {
  const off = paused || reducedMotion.matches;
  root.dataset.motion = off ? "off" : "on";
  if (motionToggle) {
    motionToggle.setAttribute("aria-pressed", String(off));
    motionToggle.textContent = reducedMotion.matches
      ? "Movimento reduzido"
      : off
        ? "Ativar animações"
        : "Pausar animações";
    motionToggle.disabled = reducedMotion.matches;
  }
}
motionToggle?.addEventListener("click", () => {
  paused = !paused;
  try {
    localStorage.setItem("artecruz-motion-paused", String(paused));
  } catch {
    /* Navegação ainda funciona sem armazenamento. */
  }
  updateMotion();
});
reducedMotion.addEventListener("change", updateMotion);
updateMotion();

// Links continuam sendo navegação HTML normal. A cortina apenas acompanha a saída.
document.addEventListener("click", (event) => {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    root.dataset.motion === "off"
  )
    return;
  const anchor =
    event.target instanceof Element
      ? event.target.closest<HTMLAnchorElement>("a[href]")
      : null;
  if (!anchor || anchor.target || anchor.hasAttribute("download")) return;
  const destination = new URL(anchor.href);
  if (
    destination.origin !== location.origin ||
    (destination.pathname === location.pathname &&
      destination.search === location.search)
  )
    return;
  event.preventDefault();
  root.classList.add("is-leaving");
  window.setTimeout(() => location.assign(destination.href), 300);
});
window.addEventListener("pageshow", () => root.classList.remove("is-leaving"));

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) {
          entry.target.classList.add("has-entered");
          observer.unobserve(entry.target);
        }
    },
    { threshold: 0.08 },
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

const search = document.querySelector<HTMLInputElement>(
  "[data-archive-search]",
);
const cards = [
  ...document.querySelectorAll<HTMLElement>("[data-archive-card]"),
];
const filters = [
  ...document.querySelectorAll<HTMLButtonElement>("[data-filter]"),
];
let selectedCategory = "Todas";
const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
function filterArchive() {
  let count = 0;
  for (const card of cards) {
    const matches =
      (selectedCategory === "Todas" ||
        card.dataset.category === selectedCategory) &&
      normalize(card.dataset.search || "").includes(
        normalize(search?.value || ""),
      );
    card.hidden = !matches;
    if (matches) count++;
  }
  const status = document.querySelector<HTMLElement>("[data-results-count]");
  if (status)
    status.textContent = `${count} ${count === 1 ? "registro" : "registros"}`;
  const empty = document.querySelector<HTMLElement>("[data-empty]");
  if (empty) empty.hidden = count > 0;
  filters.forEach((filter) =>
    filter.setAttribute(
      "aria-pressed",
      String(filter.dataset.filter === selectedCategory),
    ),
  );
}
search?.addEventListener("input", filterArchive);
filters.forEach((filter) =>
  filter.addEventListener("click", () => {
    selectedCategory = filter.dataset.filter || "Todas";
    filterArchive();
  }),
);
document
  .querySelector("[data-clear-filters]")
  ?.addEventListener("click", () => {
    if (search) search.value = "";
    selectedCategory = "Todas";
    filterArchive();
    search?.focus();
  });

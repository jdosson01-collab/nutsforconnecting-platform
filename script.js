const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}
const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();


// Touch It catalogue: local search, category filters and concept previews.
const productCards = [...document.querySelectorAll(".product-card")];
const filterButtons = [...document.querySelectorAll(".catalog-filter")];
const productSearch = document.querySelector("#product-search");
const emptyMessage = document.querySelector("#catalog-empty");
let activeProductFilter = "all";
function filterTouchProducts() {
  const term = (productSearch?.value || "").trim().toLowerCase();
  let visible = 0;
  productCards.forEach((card) => {
    const categoryMatch = activeProductFilter === "all" || card.dataset.category === activeProductFilter;
    const searchMatch = !term || (card.dataset.name + " " + card.innerText).toLowerCase().includes(term);
    const show = categoryMatch && searchMatch;
    card.hidden = !show;
    if (show) visible += 1;
  });
  if (emptyMessage) emptyMessage.hidden = visible !== 0;
}
filterButtons.forEach((button) => button.addEventListener("click", () => {
  activeProductFilter = button.dataset.filter;
  filterButtons.forEach((item) => {
    const active = item === button;
    item.classList.toggle("active", active);
    item.setAttribute("aria-pressed", String(active));
  });
  filterTouchProducts();
}));
if (productSearch) productSearch.addEventListener("input", filterTouchProducts);
const conceptModal = document.querySelector("#concept-modal");
const conceptTitle = document.querySelector("#concept-modal-title");
function closeConceptModal() { if (conceptModal) conceptModal.hidden = true; }
document.querySelectorAll(".concept-link").forEach((button) => button.addEventListener("click", () => {
  if (conceptTitle) conceptTitle.textContent = button.dataset.concept || "Product idea";
  if (conceptModal) conceptModal.hidden = false;
}));
document.querySelector(".concept-modal-close")?.addEventListener("click", closeConceptModal);
conceptModal?.addEventListener("click", (event) => { if (event.target === conceptModal) closeConceptModal(); });
document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeConceptModal(); });

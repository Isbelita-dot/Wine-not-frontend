import { getAllWines } from "../services/api.js";
import { createWineCard } from "../components/wineCard.js";
import { updateCartCounter } from "../utils/cartCounter.js";

const catalogContainer = document.querySelector("#catalog-products");
const searchInput = document.querySelector("#search-input");
const typeFilter = document.querySelector("#type-filter");
const regionFilter = document.querySelector("#region-filter");
const sortFilter = document.querySelector("#sort-filter");
const resultsCount = document.querySelector("#results-count");
const loadMoreButton = document.querySelector("#load-more-btn");

let wines = [];
let filteredWines = [];
let visibleWines = 6;

function renderCatalog(products) {
  if (products.length === 0) {
    catalogContainer.innerHTML = `
      <div class="empty-state">
        <h3>No se encontraron vinos</h3>
        <p>Prueba con otros filtros o realiza una nueva búsqueda.</p>
      </div>
    `;

    resultsCount.textContent = "Mostrando 0 vinos";
    loadMoreButton.style.display = "none";
    return;
  }

  const winesToShow = products.slice(0, visibleWines);

  console.log("Productos recibidos:", products.length);
  console.log("Productos a mostrar:", winesToShow.length);
  console.log(winesToShow);

  catalogContainer.innerHTML = winesToShow.map(createWineCard).join("");

  resultsCount.textContent = `Mostrando ${winesToShow.length} de ${products.length} vino${products.length !== 1 ? "s" : ""}`;

  loadMoreButton.style.display =
    products.length > visibleWines ? "inline-flex" : "none";
}

function filterWines() {
  const search = searchInput.value.toLowerCase().trim();
  const type = typeFilter.value;
  const region = regionFilter.value;
  const sort = sortFilter.value;

  filteredWines = wines.filter((wine) => {
    const matchesSearch =
      wine.name.toLowerCase().includes(search) ||
      wine.winery.toLowerCase().includes(search);

    const matchesType = type === "" || wine.type === type;

    const matchesRegion = region === "" || wine.region === region;

    return matchesSearch && matchesType && matchesRegion;
  });

  switch (sort) {
    case "price-asc":
      filteredWines = [...filteredWines].sort((a, b) => a.price - b.price);
      break;

    case "price-desc":
      filteredWines = [...filteredWines].sort((a, b) => b.price - a.price);
      break;

    case "rating":
      filteredWines = [...filteredWines].sort((a, b) => b.rating - a.rating);
      break;

    default: {
      const collator = new Intl.Collator("es");
      filteredWines = [...filteredWines].sort((a, b) =>
        collator.compare(a.name, b.name),
      );
    }
  }

  visibleWines = 4;

  renderCatalog(filteredWines);
}

async function loadCatalog() {
  catalogContainer.innerHTML = `
    <div class="loading-spinner"></div>
  `;

  try {
    wines = await getAllWines();

    filteredWines = [...wines];

    renderCatalog(filteredWines);
  } catch (error) {
    console.error(error);

    catalogContainer.innerHTML = `
      <div class="empty-state">
        <h3>Error</h3>
        <p>No se pudieron cargar los vinos.</p>
      </div>
    `;

    resultsCount.textContent = "0 vinos";
    loadMoreButton.style.display = "none";
  }
}

searchInput?.addEventListener("input", filterWines);
typeFilter?.addEventListener("change", filterWines);
regionFilter?.addEventListener("change", filterWines);
sortFilter?.addEventListener("change", filterWines);

loadMoreButton?.addEventListener("click", () => {
  visibleWines += 6;
  renderCatalog(filteredWines);
});

loadCatalog();
updateCartCounter();

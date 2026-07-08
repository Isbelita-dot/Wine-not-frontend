import wines from "../data/wines.js";
import { createWineCard } from "../components/wineCard.js";
import { updateCartCounter } from "../utils/cartCounter.js";


const catalogContainer = document.querySelector("#catalog-products");
const searchInput = document.querySelector("#search-input");
const typeFilter = document.querySelector("#type-filter");
const regionFilter = document.querySelector("#region-filter");
const sortFilter = document.querySelector("#sort-filter");
const resultsCount = document.querySelector("#results-count");

let filteredWines = [...wines];

function renderCatalog(products) {
  catalogContainer.innerHTML = products
    .map(createWineCard)
    .join("");

  resultsCount.textContent = `Mostrando ${products.length} vino${products.length !== 1 ? "s" : ""}`;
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

    const matchesType =
      type === "" || wine.type === type;

    const matchesRegion =
      region === "" || wine.region === region;

    return matchesSearch && matchesType && matchesRegion;
  });

  switch (sort) {
    case "price-asc":
      filteredWines.sort((a, b) => a.price - b.price);
      break;

    case "price-desc":
      filteredWines.sort((a, b) => b.price - a.price);
      break;

    case "rating":
      filteredWines.sort((a, b) => b.rating - a.rating);
      break;

    default:
      break;
  }

  renderCatalog(filteredWines);
}

searchInput.addEventListener("input", filterWines);
typeFilter.addEventListener("change", filterWines);
regionFilter.addEventListener("change", filterWines);
sortFilter.addEventListener("change", filterWines);

renderCatalog(wines);
updateCartCounter();
import wines from "../data/wines.js";
import { createWineCard } from "../components/wineCard.js";
import { updateCartCounter } from "../utils/cartCounter.js";


const featuredContainer = document.querySelector("#featured-products");

const featuredWines = wines.filter((wine) =>
  [1, 3, 4, 5].includes(wine.id)
);

if (featuredContainer) {
  featuredContainer.innerHTML = featuredWines
    .map(createWineCard)
    .join("");
}
updateCartCounter();
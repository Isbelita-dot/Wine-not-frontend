import { getAllWines } from "../services/api.js";
import { createWineCard } from "../components/wineCard.js";
import { updateCartCounter } from "../utils/cartCounter.js";

const featuredContainer = document.querySelector("#featured-products");

async function loadFeaturedWines() {
  featuredContainer.innerHTML = `
    <div class="loading-spinner"></div>
  `;

  try {
    const wines = await getAllWines();

    const featuredWines = wines.slice(0, 4);

    featuredContainer.innerHTML = featuredWines
      .map(createWineCard)
      .join("");

    if (!document.querySelector(".featured-actions")) {
      featuredContainer.insertAdjacentHTML(
        "afterend",
        `
        <div class="featured-actions">
          <a href="catalog.html" class="btn btn-primary">
            Ver más vinos
          </a>
        </div>
        `
      );
    }
  } catch (error) {
    console.error("Error loading featured wines:", error);

    featuredContainer.innerHTML = `
      <p>No se pudieron cargar los vinos destacados.</p>
    `;
  }
}

loadFeaturedWines();
updateCartCounter();
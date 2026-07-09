import { addToCart } from "../utils/cart.js";
import wines from "../data/wines.js";
import { createWineCard } from "../components/wineCard.js";
import { updateCartCounter } from "../utils/cartCounter.js";
import { showToast } from "../utils/toast.js";

const detailContainer = document.querySelector("#wine-detail");
const relatedContainer = document.querySelector("#related-products");

const params = new URLSearchParams(window.location.search);
const wineId = Number(params.get("id"));

const wine = wines.find((item) => item.id === wineId);

if (!wine) {
  detailContainer.innerHTML = `
    <h2>Vino no encontrado</h2>

    <p>El producto que buscas no existe.</p>

    <a href="catalog.html" class="btn btn-primary">
      Volver al catálogo
    </a>
  `;
} else {
  detailContainer.innerHTML = `
    <div class="wine-detail-grid">

      <div class="wine-image">
        <img
          src="${wine.image}"
          alt="${wine.name}"
        >
      </div>

      <div class="wine-info">

        ${
          wine.badge
            ? `<span class="product-badge ${wine.badge.toLowerCase()}">${wine.badge}</span>`
            : ""
        }

        <h1>${wine.name}</h1>

        <p class="wine-winery">
          ${wine.winery}
        </p>

        <p class="wine-rating">
          ★ ${wine.rating.toFixed(1).replace(".", ",")}
        </p>

        <p class="wine-price">
          ${wine.price.toFixed(2).replace(".", ",")} €
        </p>

        <ul class="wine-features">
          <li><strong>Tipo:</strong> ${wine.type}</li>
          <li><strong>Región:</strong> ${wine.region}</li>
          <li><strong>Uva:</strong> ${wine.grape}</li>
        </ul>

        <p class="wine-description">
          ${wine.description}
        </p>

        <div class="quantity-selector">

          <button
            class="quantity-btn"
            id="decrease"
          >
            −
          </button>

          <span id="quantity">1</span>

          <button
            class="quantity-btn"
            id="increase"
          >
            +
          </button>

        </div>

        <button class="btn btn-primary add-cart-btn">
          Añadir al carrito
        </button>

      </div>

    </div>
  `;

  const relatedWines = wines
    .filter((item) => item.id !== wine.id)
    .slice(0, 3);

  relatedContainer.innerHTML = relatedWines
    .map(createWineCard)
    .join("");


  let quantity = 1;

  const quantityElement = document.querySelector("#quantity");
  const increaseButton = document.querySelector("#increase");
  const decreaseButton = document.querySelector("#decrease");
  const addCartButton = document.querySelector(".add-cart-btn");

  increaseButton.addEventListener("click", () => {
    quantity++;
    quantityElement.textContent = quantity;
  });

  decreaseButton.addEventListener("click", () => {
    if (quantity > 1) {
      quantity--;
      quantityElement.textContent = quantity;
    }
  });

  addCartButton.addEventListener("click", () => {
    addToCart(wine, quantity);
    updateCartCounter();

    showToast(`Se añadieron ${quantity} unidad(es) al carrito.`);
  });
}
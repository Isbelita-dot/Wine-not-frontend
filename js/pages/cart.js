import { getCart, saveCart } from "../utils/cart.js";
import wines from "../data/wines.js";
import { updateCartCounter } from "../utils/cartCounter.js";


const cartItemsContainer = document.querySelector("#cart-items");
const cartTotal = document.querySelector("#cart-total");
const subtotalPrice = document.querySelector("#subtotal-price");
const emptyCart = document.querySelector("#empty-cart");
const cartLayout = document.querySelector(".cart-layout");

function formatPrice(price) {
  return `${price.toFixed(2).replace(".", ",")} €`;
}

function renderCart() {
  const cart = getCart();

  if (cart.length === 0) {
    cartLayout.style.display = "none";
    emptyCart.style.display = "flex";
    return;
  }

  cartLayout.style.display = "grid";
  emptyCart.style.display = "none";

  let total = 0;

  cartItemsContainer.innerHTML = cart
    .map((item) => {
      const wine = wines.find((w) => w.id === item.id);

      const subtotal = item.price * item.quantity;
      total += subtotal;

      return `
        <article class="cart-item">

          <img
            src="${item.image}"
            alt="${item.name}"
          >

          <div class="cart-info">

            <h2>${item.name}</h2>

            <p class="cart-winery">
              ${wine.winery}
            </p>

            <p class="cart-meta">
              ${wine.type} · ${wine.region}
            </p>

            <p class="cart-price">
              ${formatPrice(item.price)}
            </p>

            <div class="cart-quantity">

              <button
                class="decrease-btn"
                data-id="${item.id}"
              >
                −
              </button>

              <span>${item.quantity}</span>

              <button
                class="increase-btn"
                data-id="${item.id}"
              >
                +
              </button>

            </div>

            <p class="cart-subtotal">
              Subtotal:
              <strong>${formatPrice(subtotal)}</strong>
            </p>

            <button
              class="remove-btn"
              data-id="${item.id}"
            >
              Eliminar
            </button>

          </div>

        </article>
      `;
    })
    .join("");

  subtotalPrice.textContent = formatPrice(total);
  cartTotal.textContent = formatPrice(total);

  document.querySelectorAll(".increase-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const id = Number(button.dataset.id);

      const product = cart.find((item) => item.id === id);

      product.quantity++;

      saveCart(cart);
      updateCartCounter();

      renderCart();
    });
  });

  document.querySelectorAll(".decrease-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const id = Number(button.dataset.id);

      const product = cart.find((item) => item.id === id);

      if (product.quantity > 1) {
        product.quantity--;

        saveCart(cart);
        updateCartCounter();

        renderCart();
      }
    });
  });

  document.querySelectorAll(".remove-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const id = Number(button.dataset.id);

      const updatedCart = cart.filter((item) => item.id !== id);

      saveCart(updatedCart);
      updateCartCounter();

      renderCart();
    });
  });
}

renderCart();
updateCartCounter();
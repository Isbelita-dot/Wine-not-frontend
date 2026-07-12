import { getCart, saveCart } from "../utils/cart.js";
import { getAllWines } from "../services/api.js";
import { updateCartCounter } from "../utils/cartCounter.js";
import { showToast } from "../utils/toast.js";

const cartItemsContainer = document.querySelector("#cart-items");
const cartTotal = document.querySelector("#cart-total");
const subtotalPrice = document.querySelector("#subtotal-price");
const emptyCart = document.querySelector("#empty-cart");
const cartLayout = document.querySelector(".cart-layout");

const checkoutButton = document.querySelector("#checkout-btn");
const checkoutModal = document.querySelector("#checkout-modal");
const modalTotal = document.querySelector("#modal-total");
const cancelCheckout = document.querySelector("#cancel-checkout");
const confirmCheckout = document.querySelector("#confirm-checkout");

let wines = [];

function formatPrice(price) {
  return `${price.toFixed(2).replace(".", ",")} €`;
}

async function renderCart() {
  cartItemsContainer.innerHTML = `
    <div class="loading-spinner"></div>
  `;

  if (wines.length === 0) {
    wines = await getAllWines();
  }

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
              ${wine?.winery ?? ""}
            </p>

            <p class="cart-meta">
              ${wine?.type ?? ""} · ${wine?.region ?? ""}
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
    button.addEventListener("click", async () => {
      const id = Number(button.dataset.id);

      const product = cart.find((item) => item.id === id);

      product.quantity++;

      saveCart(cart);
      updateCartCounter();

      await renderCart();
    });
  });

  document.querySelectorAll(".decrease-btn").forEach((button) => {
    button.addEventListener("click", async () => {
      const id = Number(button.dataset.id);

      const product = cart.find((item) => item.id === id);

      if (product.quantity > 1) {
        product.quantity--;

        saveCart(cart);
        updateCartCounter();

        await renderCart();
      }
    });
  });

  document.querySelectorAll(".remove-btn").forEach((button) => {
    button.addEventListener("click", async () => {
      const id = Number(button.dataset.id);

      const updatedCart = cart.filter((item) => item.id !== id);

      saveCart(updatedCart);
      updateCartCounter();

      showToast("Producto eliminado del carrito.");

      await renderCart();
    });
  });

  if (checkoutButton) {
    checkoutButton.onclick = () => {
      modalTotal.textContent = formatPrice(total);
      checkoutModal.classList.add("show");
    };
  }
}

cancelCheckout.addEventListener("click", () => {
  checkoutModal.classList.remove("show");
});

confirmCheckout.addEventListener("click", () => {
  saveCart([]);

  updateCartCounter();

  checkoutModal.classList.remove("show");

  showToast("¡Gracias por tu compra!");

  setTimeout(() => {
    window.location.href = "index.html";
  }, 1800);
});

renderCart();
updateCartCounter();
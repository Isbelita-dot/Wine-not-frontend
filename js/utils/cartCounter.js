import { getCart } from "./cart.js";

export function updateCartCounter() {

  const counter = document.querySelector("#cart-count");

  if (!counter) return;

  const cart = getCart();

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  counter.textContent = totalItems;

}
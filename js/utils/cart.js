import { updateCartCounter } from "../utils/cartCounter.js";

const STORAGE_KEY = "wine-not-cart";

export function getCart() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

export function saveCart(cart) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

export function addToCart(wine, quantity = 1) {
  const cart = getCart();

  const existingWine = cart.find((item) => item.id === wine.id);

  if (existingWine) {
    existingWine.quantity += quantity;
  } else {
    cart.push({
      id: wine.id,
      name: wine.name,
      image: wine.image,
      price: wine.price,
      quantity,
    });
  }

  saveCart(cart);
}

export function removeFromCart(id) {
  const cart = getCart().filter((item) => item.id !== id);
  saveCart(cart);
}

export function clearCart() {
  localStorage.removeItem(STORAGE_KEY);
}
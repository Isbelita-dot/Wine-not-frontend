import {
  getAllWines,
  createWine,
  updateWine,
  deleteWine,
} from "../services/api.js";

import { updateCartCounter } from "../utils/cartCounter.js";

const wineList = document.querySelector("#wine-list");
const form = document.querySelector("#wine-form");

const idInput = document.querySelector("#wine-id");
const nameInput = document.querySelector("#name");
const wineryInput = document.querySelector("#winery");
const typeInput = document.querySelector("#type");
const regionInput = document.querySelector("#region");
const grapeInput = document.querySelector("#grape");
const priceInput = document.querySelector("#price");
const stockInput = document.querySelector("#stock");
const countryInput = document.querySelector("#country");
const yearInput = document.querySelector("#year");
const ratingInput = document.querySelector("#rating");
const badgeInput = document.querySelector("#badge");
const categoryInput = document.querySelector("#category");
const imageInput = document.querySelector("#image");
const descriptionInput = document.querySelector("#description");

let wines = [];

async function loadWines() {
  wines = await getAllWines();
  renderWines();
}

function renderWines() {
  wineList.innerHTML = "";

  wines.forEach((wine) => {
    const card = document.createElement("article");

    card.className = "admin-card";

    card.innerHTML = `
      <img
        src="${wine.image}"
        alt="${wine.name}"
      >

      <div class="admin-info">

        <h3>${wine.name}</h3>

        <p>${wine.winery}</p>

        <p>${wine.type} · ${wine.region}</p>

        <p class="admin-price">
          ${wine.price.toFixed(2).replace(".", ",")} €
        </p>

      </div>

      <div class="admin-actions">

        <button
          class="edit-btn"
          data-id="${wine.id}"
        >
          Editar
        </button>

        <button
          class="delete-btn"
          data-id="${wine.id}"
        >
          Eliminar
        </button>

      </div>
    `;

    wineList.appendChild(card);
  });

  addEvents();
}

function addEvents() {
  document.querySelectorAll(".edit-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const wine = wines.find(
        (item) => item.id === Number(button.dataset.id)
      );

      idInput.value = wine.id;
      nameInput.value = wine.name;
      wineryInput.value = wine.winery;
      typeInput.value = wine.type;
      regionInput.value = wine.region;
      grapeInput.value = wine.grape;
      priceInput.value = wine.price;
      stockInput.value = wine.stock;
      countryInput.value = wine.country;
      yearInput.value = wine.year;
      ratingInput.value = wine.rating;
      badgeInput.value = wine.badge;
      categoryInput.value = wine.category_id;
      imageInput.value = wine.image;
      descriptionInput.value = wine.description;

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  });

  document.querySelectorAll(".delete-btn").forEach((button) => {
    button.addEventListener("click", async () => {
      await deleteWine(Number(button.dataset.id));
      await loadWines();
    });
  });
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const wine = {
    name: nameInput.value,
    description: descriptionInput.value,
    winery: wineryInput.value,
    grape: grapeInput.value,
    rating: Number(ratingInput.value),
    badge: badgeInput.value,
    price: Number(priceInput.value),
    stock: Number(stockInput.value),
    country: countryInput.value,
    region: regionInput.value,
    year: Number(yearInput.value),
    image_url: imageInput.value,
    category_id: Number(categoryInput.value),
  };

  if (idInput.value) {
    await updateWine(Number(idInput.value), wine);
  } else {
    await createWine(wine);
  }

  form.reset();
  idInput.value = "";

  await loadWines();
});

loadWines();
updateCartCounter();
import wines from "../data/wines.js";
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
const imageInput = document.querySelector("#image");
const descriptionInput = document.querySelector("#description");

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
      imageInput.value = wine.image;
      descriptionInput.value = wine.description;

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

    });

  });

  document.querySelectorAll(".delete-btn").forEach((button) => {

    button.addEventListener("click", () => {

      const index = wines.findIndex(
        (wine) => wine.id === Number(button.dataset.id)
      );

      if (index !== -1) {

        wines.splice(index, 1);

        renderWines();

      }

    });

  });

}

form.addEventListener("submit", (event) => {

  event.preventDefault();

  const wine = {
    id: idInput.value ? Number(idInput.value) : Date.now(),
    name: nameInput.value,
    winery: wineryInput.value,
    type: typeInput.value,
    region: regionInput.value,
    grape: grapeInput.value,
    price: Number(priceInput.value),
    image: imageInput.value,
    description: descriptionInput.value,
    rating: 4.5,
    badge: "Nuevo",
  };

  const existingWine = wines.find(
    (item) => item.id === wine.id
  );

  if (existingWine) {

    Object.assign(existingWine, wine);

  } else {

    wines.push(wine);

  }

  form.reset();

  idInput.value = "";

  renderWines();

});

renderWines();
updateCartCounter();
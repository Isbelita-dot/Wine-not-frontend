import {
  getAllFeedback,
  createFeedback,
} from "../services/feedbackService.js";

import { getAllWines } from "../services/wineService.js";

const form = document.querySelector("#feedback-form");
const container = document.querySelector("#feedback-container");
const wineSelect = document.querySelector("#wine_id");

document.addEventListener("DOMContentLoaded", async () => {
  await loadWines();
  await loadFeedback();
});

async function loadWines() {
  try {
    const wines = await getAllWines();

    wineSelect.innerHTML = `
      <option value="">Selecciona un vino</option>
    `;

    wines.forEach((wine) => {
      const option = document.createElement("option");

      option.value = wine.id;
      option.textContent = wine.name;

      wineSelect.appendChild(option);
    });
  } catch (error) {
    console.error("Error cargando vinos:", error);

    wineSelect.innerHTML = `
      <option value="">No se pudieron cargar los vinos</option>
    `;
  }
}

async function loadFeedback() {
  try {
    const feedback = await getAllFeedback();

    renderFeedback(feedback);
  } catch (error) {
    console.error(error);

    container.innerHTML = `
      <p class="empty-feedback">
        No se pudieron cargar las opiniones.
      </p>
    `;
  }
}

function renderFeedback(feedbackList) {
  if (!feedbackList.length) {
    container.innerHTML = `
      <p class="empty-feedback">
        Todavía no hay opiniones.
      </p>
    `;
    return;
  }

  container.innerHTML = "";

  feedbackList.forEach((feedback) => {
    const stars =
      "★".repeat(feedback.rating) +
      "☆".repeat(5 - feedback.rating);

    const date = new Date(
      feedback.created_at
    ).toLocaleDateString("es-ES");

    const card = document.createElement("article");

    card.className = "feedback-card";

    card.innerHTML = `
      <div class="feedback-header">

        <div>
          <h3>${feedback.customer_name}</h3>

          <p class="feedback-date">
            ${date}
          </p>
        </div>

        <span class="feedback-rating">
          ${stars}
        </span>

      </div>

      <p class="feedback-comment">
        ${feedback.comment}
      </p>
    `;

    container.appendChild(card);
  });
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!form.wine_id.value) {
    alert("Selecciona un vino.");
    return;
  }

  const feedback = {
    customer_name: form.customer_name.value.trim(),
    email: form.email.value.trim(),
    rating: Number(form.rating.value),
    comment: form.comment.value.trim(),
    wine_id: Number(form.wine_id.value),
  };

  try {
    await createFeedback(feedback);

    form.reset();

    await loadFeedback();

    alert("¡Gracias por compartir tu opinión!");
  } catch (error) {
    console.error(error);

    alert("No se pudo enviar la opinión.");
  }
});
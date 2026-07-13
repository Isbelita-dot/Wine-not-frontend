import { getAllFeedback } from "../services/api.js";

const container = document.querySelector("#home-feedback-container");

async function loadHomeFeedback() {

  if (!container) return;

  try {

    const feedback = await getAllFeedback();

    const topFeedback = feedback
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 3);

    feedbackContainer.innerHTML = feedback
  .slice(0, 3)
  .map(item => `
    <article class="feedback-card">

      <div class="feedback-stars">
        ★★★★★
      </div>

      <p class="feedback-text">
        ${item.comment}
      </p>

      <div class="feedback-author">

        <div class="feedback-avatar">
          ${item.name.charAt(0).toUpperCase()}
        </div>

        <div>
          <div class="feedback-name">${item.name}</div>
          <div class="feedback-role">Cliente verificado</div>
        </div>

      </div>

    </article>
  `)
  .join("");
  } catch (error) {

    console.error(error);

  }

}

loadHomeFeedback();
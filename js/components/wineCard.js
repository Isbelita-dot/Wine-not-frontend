function createRatingStars(rating = 0) {
  const fullStars = Math.floor(rating);
  const emptyStars = Math.max(0, 5 - fullStars);

  return "★".repeat(fullStars) + "☆".repeat(emptyStars);
}

export function createWineCard(wine) {
  const rating = Number(wine.rating ?? 0);
  const price = Number(wine.price ?? 0);

  return `
    <article class="product-card">

      ${
        wine.badge
          ? `<span class="product-badge ${wine.badge.toLowerCase()}">${wine.badge}</span>`
          : ""
      }

      <button
        class="favorite-btn"
        type="button"
        aria-label="Añadir a favoritos"
      >
        <span class="material-symbols-outlined">
          favorite
        </span>
      </button>

      <a
        href="wine-detail.html?id=${wine.id}"
        class="product-image-wrapper"
      >
        <img
          class="product-image"
          src="${wine.image}"
          alt="${wine.name}"
          loading="lazy"
        >
      </a>

      <div class="product-info">

        <p class="product-type">
          ${wine.type || "Vino"}
        </p>

        <h3 class="product-name">
          ${wine.name}
        </h3>

        <p class="product-winery">
          ${wine.winery}
        </p>

        <div class="product-meta">
          <span>${wine.region}</span>
          <span class="dot">•</span>
          <span>${wine.grape || "Variedad seleccionada"}</span>
        </div>

        <div class="product-bottom">

          <div>

            <p class="product-rating">
              ${createRatingStars(rating)}
              <span>${rating.toFixed(1).replace(".", ",")}</span>
            </p>

            <p class="product-price">
              ${price.toFixed(2).replace(".", ",")} €
            </p>

          </div>

          <a
            href="wine-detail.html?id=${wine.id}"
            class="product-link"
          >
            Ver vino →
          </a>

        </div>

      </div>

    </article>
  `;
}
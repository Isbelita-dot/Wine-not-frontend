function createRatingStars(rating) {
  const fullStars = Math.floor(rating);
  const emptyStars = 5 - fullStars;

  return "★".repeat(fullStars) + "☆".repeat(emptyStars);
}

export function createWineCard(wine) {
  return `
    <article class="product-card">

      ${wine.badge ? `<span class="product-badge">${wine.badge}</span>` : ""}

      <button
        class="favorite-btn"
        type="button"
        aria-label="Añadir a favoritos"
      >
        <span class="material-symbols-outlined">
          favorite
        </span>
      </button>

      <img
        class="product-image"
        src="${wine.image}"
        alt="${wine.name}"
      >

      <div class="product-info">

        <h3 class="product-name">
          ${wine.name}
        </h3>

        <p class="product-winery">
          ${wine.winery}
        </p>

        <div class="product-meta">
          <span>${wine.region}</span>
          <span>•</span>
          <span>${wine.grape}</span>
        </div>

        <p class="product-rating">
          ${createRatingStars(wine.rating)}
          <span>${wine.rating.toFixed(1).replace(".", ",")}</span>
        </p>

        <p class="product-price">
          ${wine.price.toFixed(2).replace(".", ",")} €
        </p>

        <a
          href="wine-detail.html?id=${wine.id}"
          class="btn btn-primary"
        >
          Descubrir vino →
        </a>

      </div>

    </article>
  `;
}
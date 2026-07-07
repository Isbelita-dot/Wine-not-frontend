import { createWineCard } from "../components/wineCard.js";

const featuredWines = [
  {
    id: 1,
    name: "Rioja Reserva",
    winery: "Marqués de Cáceres",
    region: "Rioja",
    grape: "Tempranillo",
    rating: 4.8,
    price: 18.9,
    image: "./assets/images/products/rioja-reserva.png",
  },
  {
    id: 2,
    name: "Protos Crianza",
    winery: "Protos",
    region: "Ribera del Duero",
    grape: "Tempranillo",
    rating: 4.7,
    price: 22.5,
    image: "./assets/images/products/protos-crianza.png",
  },
  {
    id: 3,
    name: "Albariño",
    winery: "Pazo de Señorans",
    region: "Rías Baixas",
    grape: "Albariño",
    rating: 4.9,
    price: 21.9,
    image: "./assets/images/products/albarino.png",
  },
  {
    id: 4,
    name: "Freixenet Negro",
    winery: "Freixenet",
    region: "Cataluña",
    grape: "Macabeo",
    rating: 4.6,
    price: 15.9,
    image: "./assets/images/products/freixenet.png",
  },
];

const featuredProductsContainer = document.querySelector("#featured-products");

if (featuredProductsContainer) {
  featuredProductsContainer.innerHTML = featuredWines
    .map(createWineCard)
    .join("");
}
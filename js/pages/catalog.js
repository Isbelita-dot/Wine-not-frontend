import { createWineCard } from "../components/wineCard.js";

const wines = [
  {
    id: 1,
    name: "Rioja Reserva",
    winery: "Marqués de Cáceres",
    region: "Rioja",
    grape: "Tempranillo",
    rating: 4.8,
    price: 18.9,
    badge: "Reserva",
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
    badge: "Bestseller",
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
    badge: "Premium",
    image: "./assets/images/products/albarino.png",
  },
  {
    id: 4,
    name: "Freixenet Cordon Negro",
    winery: "Freixenet",
    region: "Cataluña",
    grape: "Macabeo",
    rating: 4.6,
    price: 15.9,
    badge: "Nuevo",
    image: "./assets/images/products/freixenet.png",
  },
];

const catalogContainer = document.querySelector("#catalog-products");

if (catalogContainer) {
  catalogContainer.innerHTML = wines
    .map(createWineCard)
    .join("");
}
export function mapWine(wine) {
  return {
    id: wine.id,
    name: wine.name,
    winery: wine.country,
    type: wine.category?.name ?? "",
    region: wine.region,
    grape: "No especificada",
    rating: 5,
    price: wine.price,
    badge: "",
    image: wine.image_url,
    description: wine.description,
    stock: wine.stock,
    year: wine.year,
  };
}

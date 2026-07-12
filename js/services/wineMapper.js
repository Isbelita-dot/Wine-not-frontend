export function mapWine(wine) {
  return {
    id: wine.id,
    name: wine.name,
    winery: wine.winery,
    type: wine.category?.name ?? "",
    region: wine.region,
    grape: wine.grape,
    rating: wine.rating,
    price: wine.price,
    badge: wine.badge,
    image: wine.image_url,
    description: wine.description,
    stock: wine.stock,
    year: wine.year
  };
}
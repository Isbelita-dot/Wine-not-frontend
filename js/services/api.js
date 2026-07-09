import { mapWine } from "./wineMapper.js";

const BASE_URL = "http://127.0.0.1:8000";

export async function getWines() {
  const { data } = await axios.get(`${BASE_URL}/wines`);
  return data.map(mapWine);
}

export async function getWine(id) {
  const { data } = await axios.get(`${BASE_URL}/wines/${id}`);
  return mapWine(data);
}

export async function createWine(wine) {
  const { data } = await axios.post(`${BASE_URL}/wines`, wine);
  return mapWine(data);
}

export async function updateWine(id, wine) {
  const { data } = await axios.put(`${BASE_URL}/wines/${id}`, wine);
  return mapWine(data);
}

export async function deleteWine(id) {
  await axios.delete(`${BASE_URL}/wines/${id}`);
}
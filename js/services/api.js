import { mapWine } from "./wineMapper.js";

const BASE_URL = "http://127.0.0.1:8000";

export async function getAllWines() {
  const { data } = await axios.get(`${BASE_URL}/wines/`);

  console.log("RAW API DATA:");
  console.log("Número de vinos:", data.length);
  console.log(data);

  const wines = data.map(mapWine);

  console.log("MAPPED DATA:");
  console.log(wines);

  return wines;
}

export async function getWineById(id) {
  const { data } = await axios.get(`${BASE_URL}/wines/${id}`);
  return mapWine(data);
}

export async function createWine(wine) {
  const { data } = await axios.post(`${BASE_URL}/wines/`, wine);
  return mapWine(data);
}

export async function updateWine(id, wine) {
  const { data } = await axios.put(`${BASE_URL}/wines/${id}`, wine);
  return mapWine(data);
}

export async function deleteWine(id) {
  await axios.delete(`${BASE_URL}/wines/${id}`);
}

export async function getAllFeedback() {
  const { data } = await axios.get(`${BASE_URL}/feedback/`);
  return data;
}

export async function createFeedback(feedback) {
  const { data } = await axios.post(`${BASE_URL}/feedback/`, feedback);
  return data;
}

export async function getFeedbackById(id) {
  const { data } = await axios.get(`${BASE_URL}/feedback/${id}`);
  return data;
}

export async function updateFeedback(id, feedback) {
  const { data } = await axios.put(`${BASE_URL}/feedback/${id}`, feedback);
  return data;
}

export async function deleteFeedback(id) {
  await axios.delete(`${BASE_URL}/feedback/${id}`);
}
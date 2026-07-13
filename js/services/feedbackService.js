const BASE_URL = "http://127.0.0.1:8000";

export async function getAllFeedback() {
  const { data } = await axios.get(`${BASE_URL}/feedback/`);
  return data;
}

export async function getFeedbackById(id) {
  const { data } = await axios.get(`${BASE_URL}/feedback/${id}`);
  return data;
}

export async function createFeedback(feedback) {
  const { data } = await axios.post(`${BASE_URL}/feedback/`, feedback);
  return data;
}

export async function updateFeedback(id, feedback) {
  const { data } = await axios.put(`${BASE_URL}/feedback/${id}`, feedback);
  return data;
}

export async function deleteFeedback(id) {
  await axios.delete(`${BASE_URL}/feedback/${id}`);
}
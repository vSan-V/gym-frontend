import api from "./api";

export async function createCheckout(planId) {
  const response = await api.post("/checkout", {
    planId,
  });

  return response.data;
}

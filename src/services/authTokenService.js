import axios from "axios";
import { tokenStorage } from "../utils/tokenStorage";

const BASE_URL = "http://localhost:3000";

export async function refreshAccessToken() {
  const refreshToken = tokenStorage.getRefreshToken();

  if (!refreshToken) {
    throw new Error("Refresh token not found");
  }

  const response = await axios.post(`${BASE_URL}/auth/refresh`, {
    refreshToken,
  });

  const { accessToken, refreshToken: newRefreshToken } = response.data;

  tokenStorage.setTokens(accessToken, newRefreshToken);

  return accessToken;
}

export async function restoreSession(loadUser) {
  const accessToken = tokenStorage.getAccessToken();

  if (accessToken) {
    await loadUser();
    return;
  }

  const refreshToken = tokenStorage.getRefreshToken();

  if (!refreshToken) {
    throw new Error("No session found");
  }

  await refreshAccessToken();

  await loadUser();
}

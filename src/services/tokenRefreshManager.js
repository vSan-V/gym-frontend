import { refreshAccessToken } from "./authTokenService";

let refreshPromise = null;

export async function refreshToken() {
  if (!refreshPromise) {
    refreshPromise = (async () => {
      try {
        return await refreshAccessToken();
      } finally {
        refreshPromise = null;
      }
    })();
  }

  return refreshPromise;
}

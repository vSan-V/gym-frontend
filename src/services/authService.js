import api from "./api";

export const login = async (credentials) => {
  const response = await api.post("/auth/login", credentials);
  return response.data;
};

export const signup = async (userData) => {
  const response = await api.post("/auth/signup", userData);
  return response.data;
};

export const verifyEmail = async (token) => {
  const response = await api.get("/auth/verify-email", {
    params: {
      token,
    },
  });
  return response.data;
};

// export const refreshToken = async (refreshToken) => {
//   const response = await api.post("/auth/refresh", {
//     refreshToken,
//   });

//   return response.data;
// };

export const logout = async () => {
  const response = await api.post("/auth/logout");
  return response.data;
};

export const getProfile = async () => {
  const response = await api.get("/auth/profile");
  return response.data;
};

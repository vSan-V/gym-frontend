import { createContext, useContext, useEffect, useState } from "react";
import {
  login as loginApi,
  getProfile,
  logout as logoutApi,
} from "../services/authService";
import { restoreSession } from "../services/authTokenService";
import { tokenStorage } from "../utils/tokenStorage";
import { refreshToken } from "../services/tokenRefreshManager";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadUser = async () => {
    const profile = await getProfile();
    setUser(profile);
    return profile;
  };

  const login = async (credentials) => {
    const response = await loginApi(credentials);

    tokenStorage.setTokens(response.accessToken, response.refreshToken);

    return await loadUser();
  };

  const logout = async () => {
    try {
      await logoutApi();
    } finally {
      tokenStorage.clearTokens();
      setUser(null);
    }
  };

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        await restoreSession(loadUser);
      } catch (error) {
        try {
          await refreshToken();
          await loadUser();
        } catch {
          tokenStorage.clearTokens();
          setUser(null);
        }
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
        loadUser,
        isAuthenticated: !!user,
      }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

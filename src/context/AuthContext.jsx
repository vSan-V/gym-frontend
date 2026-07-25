import { createContext, useContext, useEffect, useState } from "react";
import {
  login as loginApi,
  getProfile,
  logout as logoutApi,
} from "../services/authService";
import { restoreSession } from "../services/authTokenService";
import { tokenStorage } from "../utils/tokenStorage";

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
    } catch (error) {
      console.error(error);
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
        tokenStorage.clearTokens();
        setUser(null);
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

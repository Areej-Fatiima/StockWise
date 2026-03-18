import { createContext, useContext, useState, useEffect } from 'react';

/**
 * Auth context backed by JWT from the backend.
 * Stores token + basic user info in memory, token in localStorage.
 */
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const isLoggedIn = Boolean(token);

  useEffect(() => {
    const storedToken = localStorage.getItem('stockwise_token');
    if (storedToken) {
      setToken(storedToken);
    }
  }, []);

  const login = (userData, jwtToken) => {
    if (jwtToken) {
      localStorage.setItem('stockwise_token', jwtToken);
      setToken(jwtToken);
    }
    setUser(userData || null);
  };

  const logout = () => {
    localStorage.removeItem('stockwise_token');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

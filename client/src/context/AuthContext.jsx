import { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../api/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('freshcart_token');
    if (token) {
      authAPI.me()
        .then(u => setUser(u))
        .catch(() => localStorage.removeItem('freshcart_token'))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    const { user, token } = await authAPI.login({ email, password });
    localStorage.setItem('freshcart_token', token);
    setUser(user);
    return user;
  };

  const register = async (data) => {
    const { user, token } = await authAPI.register(data);
    localStorage.setItem('freshcart_token', token);
    setUser(user);
    return user;
  };

  const logout = () => {
    localStorage.removeItem('freshcart_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

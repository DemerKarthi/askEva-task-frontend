import React, { createContext, useState, useEffect } from 'react';
import api from '../services/api';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuthStatus = async () => {
      let token = localStorage.getItem('token');
      if (token === 'undefined' || token === 'null') {
        localStorage.removeItem('token');
        token = null;
      }
      
      if (token) {
        try {
          // Typically we would fetch current user profile here:
          // const response = await api.get('/auth/me');
          // setUser(response.data.user);
          // For now, assuming token presence means authenticated based on architectural requirements
          setIsAuthenticated(true);
          setUser({ name: 'Admin User', role: 'admin' });
        } catch (error) {
          console.error("Auth check failed", error);
          localStorage.removeItem('token');
          setIsAuthenticated(false);
          setUser(null);
        }
      }
      setLoading(false);
    };

    checkAuthStatus();
  }, []);

  const login = async (credentials) => {
    try {
      const response = await api.post('/auth/login', credentials);
      const { token, ...user } = response.data.data;
      
      if (!token) throw new Error('Token missing from response');

      localStorage.setItem('token', token);
      setIsAuthenticated(true);
      setUser(user);
      return { success: true };
    } catch (error) {
      console.error("Login failed", error);
      return { success: false, error: error.response?.data?.message || 'Login failed' };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, loading, login, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

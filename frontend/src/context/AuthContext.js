import React, { createContext, useState, useEffect } from 'react';
import { loadAuth, saveAuth, clearAuth } from '../utils/auth';
// Authentication context for TECHswap app


export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [authState, setAuthState] = useState({ 
    token: null, 
    role: null, 
    username: null, 
    assets: { inr_balance: 0, usdt_balance: 0 } 
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const bootstrap = async () => {
      try {
        const stored = await loadAuth();
        if (stored?.token) {
          setAuthState(stored);
        }
      } catch (error) {
        console.error('Failed to load auth:', error);
      } finally {
        setLoading(false);
      }
    };
    bootstrap();
  }, []);

  const loginUser = async (data) => {
    const userData = {
      token: data.token,
      role: data.role,
      username: data.username,
      assets: data.assets || { inr_balance: 0, usdt_balance: 0 }
    };
    await saveAuth(userData);
    setAuthState(userData);
  };

  const logoutUser = async () => {
    await clearAuth();
    setAuthState({ 
      token: null, 
      role: null, 
      username: null, 
      assets: { inr_balance: 0, usdt_balance: 0 } 
    });
  };

  return (
    <AuthContext.Provider value={{ 
      authState, 
      loginUser, 
      logoutUser, 
      loading 
    }}>
      {children}
    </AuthContext.Provider>
  );
};
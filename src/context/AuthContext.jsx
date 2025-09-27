import React, { createContext, useContext, useState } from 'react';

function decodeJWT(token) {
  if (!token) return null;
  try {
    const payload = token.split('.')[1];
    const decoded = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));
    const roles = decoded.roles || [];
    let role = Array.isArray(roles) ? roles[0] : roles;
    if (role && typeof role === 'string' && role.startsWith('ROLE_')) {
      role = role.replace('ROLE_', '');
    }
    return { email: decoded.sub, role };
  } catch {
    return null;
  }
}

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem('token');
    return decodeJWT(token);
  });
  const [token, setToken] = useState(() => localStorage.getItem('token'));

  const login = (token) => {
    setToken(token);
    localStorage.setItem('token', token);
    setUser(decodeJWT(token));
  };

  const logout = (onLogout) => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    if (typeof onLogout === 'function') onLogout();
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

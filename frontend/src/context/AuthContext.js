import React, { createContext, useContext, useState } from "react";
import * as authService from "../services/authService";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => authService.getSession());

 async function signup(data) {
  const safeUser = await authService.signup(data);
  setCurrentUser(safeUser);
  return safeUser;
}

async function login(data) {
  const safeUser = await authService.login(data);
  setCurrentUser(safeUser);
  return safeUser;
}

  function logout() {
    authService.logout();
    setCurrentUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        signup,
        login,
        logout,
        isAuthenticated: !!currentUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem("rms_user");
    const savedToken = localStorage.getItem("rms_token");
    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  // Save user and token to localStorage
  const login = (userData, token) => {
    setUser(userData);
    localStorage.setItem("rms_user", JSON.stringify(userData));
    localStorage.setItem("rms_token", token);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("rms_user");
    localStorage.removeItem("rms_token");
  };

  if (loading) return <div>Loading Auth...</div>;

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
};

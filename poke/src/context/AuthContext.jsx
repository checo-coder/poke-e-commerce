import { createContext, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(localStorage.getItem('token'));
  const navigate = useNavigate();

  const login = (token) => {
    localStorage.setItem('token', token);
    setUser(token);
    navigate('/'); // Redirigir al home tras login
  };

  const logout = () => {
    localStorage.removeItem('token'); // Limpiar token
    localStorage.removeItem('userId'); // Limpiar userId
    setUser(null);                    // Limpiar estado
    navigate('/login');               // Redirigir al login
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
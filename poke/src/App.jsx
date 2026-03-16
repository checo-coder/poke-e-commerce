import './App.css'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/login';
import Registro from './pages/Registro';
import Home from './pages/Home'; 
import ProtectedRoute from './routes/ProtectedRoute';
import Navbar from './components/Navbar';
import { AuthProvider } from './context/AuthContext';
import Carrito from './pages/Carrito';

function App() {
  return (
 
    <BrowserRouter>
      
      <AuthProvider> 
        
        <Routes>
          {/* Rutas Públicas */}
          <Route path="/login" element={<Login />} />
          <Route path="/Registro" element={<Registro />} />

          {/* Rutas Protegidas */}
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Home />} />
            <Route path="/Carrito" element={<Carrito />} />
          </Route> 

          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
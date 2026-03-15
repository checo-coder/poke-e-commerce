import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/login';
import Registro from './pages/Registro';
import Home from './pages/Home'; // Importa el nuevo componente
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './routes/ProtectedRoute';
// import Navbar from './components/Navbar';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider> 
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route element={ProtectedRoute}/>
          <Route path="/home" element={<Home />} /> {/* Ruta del catálogo*/ }
          <Route path="*" element={<h1 className="text-white text-center mt-10">Página no encontrada</h1>} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;

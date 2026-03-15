import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/login';
import Registro from './pages/Registro';
import Home from './pages/Home'; // Importa el nuevo componente

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/home" element={<Home />} /> {/* Ruta del catálogo */}
        
        <Route path="*" element={<h1 className="text-white">Página no encontrada</h1>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App;
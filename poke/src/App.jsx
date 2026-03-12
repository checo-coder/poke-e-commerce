import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Login from './pages/login';

function App() {
  const [count, setCount] = useState(0)

  return (
<BrowserRouter>
      <Routes>
        {/* Rutas Públicas */}
        <Route path="/" element={<Login />} />
        {/* <Route path="/registro" element={<Registro />} /> */}

        {/* Rutas Protegidas */}
        {/* <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Home />} />
          <Route path="/perfil" element={<Perfil />} />
        </Route> */}

        {/* 404 */}
        <Route path="*" element={<h1>Página no encontrada</h1>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

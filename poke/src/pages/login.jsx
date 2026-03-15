import React, { useState } from 'react';
import { useNavigate,Link } from 'react-router-dom';


const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
  e.preventDefault();
  if (email && password) {
    localStorage.setItem('token', 'fake-jwt-token');
    navigate('/home'); // Cambia '/' por '/home'
  } else {
    alert("¡Necesitas completar los datos, Entrenador!");
  }
};

  function abrirventana() {
    // Ahora que tenemos rutas, usamos la URL del proyecto
    const url = `${window.location.origin}/Registro`;
    window.open(url, "_blank");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 font-sans">
      {/* Contenedor Principal: Estilo Pokébola */}
      <div className="relative w-full max-w-md bg-white rounded-4xl shadow-2xl overflow-hidden border-8 border-gray-800 ">
        
        {/* Franja Superior Roja */}
        <div className="bg-red-600 h-32 flex items-center justify-center relative">
          <h1 className="text-white text-3xl font-black tracking-widest uppercase">
            Poke-Login
          </h1>
          {/* Círculo central decorativo */}
          <div className="absolute -bottom-6 w-12 h-12 bg-white border-4 border-gray-800 rounded-full z-10 flex items-center justify-center">
            <div className="w-4 h-4 bg-gray-200 border-2 border-gray-400 rounded-full"></div>
          </div>
        </div>

        {/* Formulario */}
        <div className="p-10 pt-12">
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2 uppercase tracking-wide">
                Correo del Entrenador
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:border-red-500 focus:outline-none transition-colors"
                placeholder="ash@pueblopaleta.com"
              />
            </div>

            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2 uppercase tracking-wide">
                Contraseña Secreta
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:border-red-500 focus:outline-none transition-colors"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-black py-3 rounded-xl border-b-4 border-yellow-600 transform active:scale-95 transition-all uppercase tracking-widest"
            >
              ¡Yo te elijo!
            </button>
          </form>

          <p className="mt-6 text-center text-gray-500 text-xs uppercase font-bold" >
            ¿Eres nuevo?
            <Link to="/registro" className="text-red-600 hover:underline"> Regístrate aquí</Link>
          </p>
        </div>

        {/* Franja Inferior Gris */}
        <div className="bg-gray-800 h-4 w-full"></div>
      </div>
    </div>
  );
};

export default Login;
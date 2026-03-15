import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Registro = () => {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:4000/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, correo: email, contrasena: password }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("¡Registro exitoso, Entrenador! Ahora inicia sesión.");
        navigate('/'); // Redirige al login
      } else {
        alert(data.mensaje || "Error al registrarse");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("No se pudo conectar con el Centro Pokémon (Servidor)");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 font-sans">
      <div className="relative w-full max-w-md bg-white rounded-4xl shadow-2xl overflow-hidden border-8 border-gray-800">
        
        {/* Encabezado estilo Pokébola (Azul para diferenciarlo del login) */}
        <div className="bg-blue-600 h-32 flex items-center justify-center relative">
          <h1 className="text-white text-3xl font-black tracking-widest uppercase">
            Nuevo Entrenador
          </h1>
          <div className="absolute -bottom-6 w-12 h-12 bg-white border-4 border-gray-800 rounded-full z-10 flex items-center justify-center">
            <div className="w-4 h-4 bg-gray-200 border-2 border-gray-400 rounded-full"></div>
          </div>
        </div>

        <div className="p-10 pt-12">
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-gray-700 text-xs font-bold mb-1 uppercase">Nombre de Usuario</label>
              <input
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                className="w-full px-4 py-2 rounded-xl border-2 border-gray-300 focus:border-blue-500 focus:outline-none"
                placeholder="Ej. Red"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 text-xs font-bold mb-1 uppercase">Correo Electrónico</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 rounded-xl border-2 border-gray-300 focus:border-blue-500 focus:outline-none"
                placeholder="entrenador@pueblopaleta.com"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 text-xs font-bold mb-1 uppercase">Contraseña</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 rounded-xl border-2 border-gray-300 focus:border-blue-500 focus:outline-none"
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full mt-4 bg-green-500 hover:bg-green-600 text-white font-black py-3 rounded-xl border-b-4 border-green-700 transform active:scale-95 transition-all uppercase tracking-widest"
            >
              Registrarme
            </button>
          </form>

          <p className="mt-6 text-center text-gray-500 text-xs uppercase font-bold">
            ¿Ya tienes cuenta? <Link to="/" className="text-blue-600 hover:underline">Inicia Sesión</Link>
          </p>
        </div>
        <div className="bg-gray-800 h-4 w-full"></div>
      </div>
    </div>
  );
};

export default Registro;
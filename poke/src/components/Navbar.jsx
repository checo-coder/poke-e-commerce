import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const [value, setValue] = useState("");
  const [data, setData] = useState([]);

 
  const onChange = async (e) => {
    const query = e.target.value;
    setValue(query);
    
    if (query.length > 0) { 
      const response = await fetch('https://pokeapi.co/api/v2/pokemon/?limit=150'); //no me acuerdo qué link era por si falla algo
      const json = await response.json();
      setData(json.results);
    } else {
      setData([]);
    }
  };

  return (
    <nav className="bg-red-600 border-b-8 border-red-800 p-4 shadow-xl relative z-50">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        
        <Link to="/home" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-blue-400 border-4 border-white rounded-full shadow-lg group-hover:animate-spin"></div>
          <span className="text-white font-black italic text-2xl tracking-tighter uppercase">
            Poke-App
          </span>
        </Link>

        
        <div className="relative w-full max-w-md">
          <div className="flex border-4 border-gray-800 rounded-xl overflow-hidden bg-white">
            <input 
              type="text" 
              placeholder="BUSCAR GLOBAL..." 
              className="w-full p-2 font-bold outline-none uppercase text-sm"
              onChange={onChange} 
              value={value}
            />
            <button className="bg-yellow-400 px-4 border-l-4 border-gray-800 font-black hover:bg-yellow-500 transition-colors">
              Buscar
            </button>
          </div>

          
          {value && (
            <div className="absolute top-full left-0 w-full mt-2 bg-gray-200 border-4 border-gray-800 rounded-xl shadow-2xl max-h-60 overflow-y-auto overflow-x-hidden">
              {data.filter(item => item.name.startsWith(value.toLowerCase())).map((item) => (
                <div 
                  key={item.name} 
                  className="p-3 border-b-2 border-gray-300 hover:bg-white cursor-pointer font-black uppercase text-xs flex justify-between items-center group"
                >
                  <span>{item.name}</span>
                  <span className="text-[10px] bg-red-600 text-white px-2 py-1 rounded-full opacity-0 group-hover:opacity-100">VER</span>
                </div>
              ))}
            </div>
          )}
        </div>

        
        <div className="flex gap-4">
          {user ? (
            <button 
              onClick={logout}
              className="bg-gray-800 text-white font-black px-6 py-2 rounded-xl border-b-4 border-black hover:bg-gray-700 active:scale-95 transition-all text-xs"
            >
              CERRAR SESIÓN
            </button>
          ) : (
            <Link to="/" className="bg-green-500 text-white font-black px-6 py-2 rounded-xl border-b-4 border-green-700 text-xs">
              LOGIN
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
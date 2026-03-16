import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import PokemonCard from '../components/PokemonCard';
import SearchPokedex from '../components/SearchPokedex';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  
  // Estados
  const [pokemonList, setPokemonList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [calidadFiltro, setCalidadFiltro] = useState('todos');
  const [userId, setUserId] = useState(null);

  // 1. Efecto para recuperar el ID del usuario del token
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decoded = jwtDecode(token);
        console.log("Token decodificado:", decoded);
        
        // Usamos idUsuario porque así lo definiste en tu Backend
        if (decoded.idUsuario) {
          setUserId(decoded.idUsuario);
        }
      } catch (error) {
        console.error("Error al decodificar el token:", error);
      }
    }
  }, []);

  // 2. Lógica de filtrado para el buscador
  const filteredPokemon = pokemonList.filter(p => {
    const coincideNombre = p.nombre.toLowerCase().includes(search.toLowerCase());
    const coincideCalidad = calidadFiltro === 'todos' || p.calidad === calidadFiltro;
    return coincideNombre && coincideCalidad;
  });

  // 3. Función para añadir al carrito (POST /carrito)
  const handleAgregarAlCarrito = async (pokemon) => {
    // Verificación de seguridad: si el estado userId está vacío, intentamos leer el token de nuevo
    let currentId = userId;
    
    if (!currentId) {
      const token = localStorage.getItem('token');
      if (token) {
        const decoded = jwtDecode(token);
        currentId = decoded.idUsuario;
      }
    }

    if (!currentId) {
      alert("No se pudo identificar al usuario. Por favor, inicia sesión de nuevo.");
      navigate('/login');
      return;
    }

    try {
      const response = await fetch('http://localhost:4000/carrito', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id_cliente: currentId, // Enviamos el ID al backend
          item: pokemon          // Enviamos el objeto Pokemon completo
        })
      });

      if (response.ok) {
        alert(`¡${pokemon.nombre} se añadió a tu mochila!`);
      } else {
        const errorData = await response.json();
        alert("Error: " + (errorData.mensaje || "No se pudo agregar"));
      }
    } catch (error) {
      console.error("Error al conectar con la API de carrito:", error);
      alert("Error de conexión con el servidor");
    }
  };

  // 4. Carga inicial del catálogo de Pokémon
  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        const response = await fetch('http://localhost:4000/pokemon/catalogo');
        const data = await response.json();
        setPokemonList(data.pokemones || []);
        setLoading(false);
      } catch (error) {
        console.error("Error al cargar el catálogo:", error);
        setLoading(false);
      }
    };
    fetchPokemon();
  }, []);

  if (loading) return (
    <div className="min-h-screen bg-red-600 flex items-center justify-center text-white font-black text-2xl animate-pulse italic">
      CONECTANDO A LA RED POKÉMON...
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-900 p-6 pb-24">
      <div className="max-w-7xl mx-auto">
        
        {/* Header con Logout */}
        <header className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 bg-red-600 p-6 rounded-b-3xl border-b-8 border-red-800 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-400 border-4 border-white rounded-full shadow-lg"></div>
            <h1 className="text-white font-black italic text-3xl tracking-tighter uppercase">
                Catálogo de Entrenador
            </h1>
          </div>

          <button 
            onClick={logout}
            className="bg-gray-800 text-white font-black px-6 py-2 rounded-xl border-b-4 border-black hover:bg-red-700 transition-all text-sm uppercase"
          >
            Cerrar Sesión
          </button>
        </header>

        {/* Buscador y Filtros */}
        <SearchPokedex 
          search={search} 
          setSearch={setSearch} 
          calidadFiltro={calidadFiltro} 
          setCalidadFiltro={setCalidadFiltro} 
        />

        {/* Listado de Pokémon */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPokemon.length > 0 ? (
            filteredPokemon.map((poke) => (
              <PokemonCard 
                key={poke.id || poke.nombre} 
                poke={poke} 
                onAdd={handleAgregarAlCarrito} 
              />
            ))
          ) : (
            <div className="col-span-full text-center py-20">
              <p className="text-gray-500 font-black text-2xl uppercase tracking-widest">
                No se encontraron resultados
              </p>
            </div>
          )}
        </div>

        {/* Botón flotante para el Carrito */}
        <button 
          onClick={() => navigate('/Carrito')} 
          className="fixed bottom-8 right-8 bg-blue-600 text-white p-5 rounded-full shadow-2xl border-4 border-white hover:bg-blue-700 hover:scale-110 active:scale-90 transition-all z-50"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="32" 
            height="32" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="3" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
        </button>

      </div>
    </div>
  );
};

export default Home;
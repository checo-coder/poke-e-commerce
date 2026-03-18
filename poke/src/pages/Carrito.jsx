import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import PokemonCard from '../components/PokemonCard';

const Carrito = () => {
  const navigate = useNavigate();
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1. Obtener los productos del carrito al cargar
  useEffect(() => {
    const obtenerCarrito = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      try {
        const decoded = jwtDecode(token);
        // Usamos idUsuario que es como viene en tu token de backend
        const id_cliente = decoded.idUsuario; 

        const response = await fetch(`http://localhost:4000/carrito/${id_cliente}`);
        const data = await response.json();

        if (response.ok) {
          // Tu API devuelve: { productos: [ { items: {...} }, ... ] }
          const listaLimpia = data.productos.map(fila => fila.items);
          setProductos(listaLimpia);
        }
      } catch (error) {
        console.error("Error al obtener el carrito:", error);
      } finally {
        setLoading(false);
      }
    };

    obtenerCarrito();
  }, [navigate]);

  const handleEliminarItem = async (nombrePokemon) => {
    const token = localStorage.getItem('token');
    if (!token) return;

    try {
      const decoded = jwtDecode(token);
      const id_cliente = decoded.idUsuario;

      const response = await fetch('http://localhost:4000/carrito/eliminar-item', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          id_usuario: id_cliente, 
          pokemonNombre: nombrePokemon 
        })
      });

      if (response.ok) {
        // Actualizamos el estado local quitando ese pokemon de la lista
        // para que desaparezca de la pantalla al instante
        setProductos(productos.filter(p => p.nombre !== nombrePokemon));
      } else {
        alert("No se pudo liberar al Pokémon");
      }
    } catch (error) {
      console.error("Error al eliminar:", error);
      alert("Error de conexión");
    }
  };

  const handleFinalizarCompra = async () => {
  const token = localStorage.getItem('token');
  if (!token) return;

  try {
    const decoded = jwtDecode(token);
    const id_cliente = decoded.idUsuario;

    // Mostramos una confirmación antes de borrar todo
    if (!window.confirm("¿Estás seguro de que quieres finalizar la compra? Tu mochila se vaciará.")) {
      return;
    }

    const response = await fetch('http://localhost:4000/pago', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id_cliente: id_cliente })
    });

    const data = await response.json();

    if (response.ok) {
      alert("¡Pago procesado con éxito! Tus Pokémon han sido enviados al Centro Pokémon.");
      setProductos([]); // Vaciamos el estado en el frontend para que la pantalla se actualice
      navigate('/');   // Opcional: Volver al catálogo
    } else {
      alert("Error: " + data.mensaje);
    }
  } catch (error) {
    console.error("Error al procesar el pago:", error);
    alert("Hubo un fallo en la conexión con el servidor.");
  }
};

  // 2. Calcular el total (Asegurando que los valores sean números)
  const totalCompra = productos.reduce((acc, p) => {
    // Si no tiene precio, usamos 100 como valor base
    const precioPokemon = p.precio ? Number(p.precio) : 100;
    return acc + precioPokemon;
  }, 0);

  if (loading) return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="text-blue-400 font-black text-2xl animate-pulse uppercase italic">
        Abriendo Mochila...
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Encabezado del Carrito estilizado como Pokédex */}
        <header className="flex justify-between items-center mb-10 bg-blue-600 p-6 rounded-b-3xl border-b-8 border-blue-800 shadow-2xl">
          <button 
            onClick={() => navigate('/')}
            className="bg-white/20 hover:bg-white/40 p-2 rounded-full transition-all"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          
          <h1 className="text-white font-black italic text-3xl uppercase tracking-tighter">
            Mi Mochila
          </h1>

          <div className="bg-yellow-400 text-black px-6 py-2 rounded-xl font-black text-xl border-4 border-black shadow-lg">
            ${totalCompra} Pk$
          </div>
        </header>

        {productos.length === 0 ? (
          <div className="text-center py-32 bg-gray-800 rounded-3xl border-4 border-dashed border-gray-700">
            <p className="text-gray-500 font-black text-2xl uppercase italic tracking-widest">
              Tu mochila está vacía
            </p>
            <button 
              onClick={() => navigate('/')}
              className="mt-6 bg-blue-500 hover:bg-blue-600 text-white font-black px-8 py-3 rounded-xl transition-all uppercase"
            >
              Ir a capturar Pokémon
            </button>
          </div>
        ) : (
          <>
            {/* Grid de Pokémon capturados */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {productos.map((poke, index) => (
                <div key={index} className="flex flex-col gap-3 group">
                  <PokemonCard 
                    poke={poke} 
                  />
                </div>
              ))}
            </div>

            {/* Resumen Final de Compra */}
            <footer className="mt-16 p-10 bg-gray-800 rounded-4xl border-t-8 border-blue-600 shadow-2xl text-center">
              <p className="text-gray-400 font-black uppercase tracking-widest mb-2">
                Total de la Orden
              </p>
              <h2 className="text-white text-6xl font-black mb-8">
                ${totalCompra} <span className="text-yellow-400">Pk$</span>
              </h2>
              
              <div className="flex flex-col md:flex-row justify-center gap-4">
                <button 
                   onClick={() => handleFinalizarCompra()}
                   className="bg-green-500 hover:bg-green-600 text-white font-black px-16 py-5 rounded-2xl border-b-8 border-green-800 text-2xl transition-transform active:scale-95 uppercase tracking-tighter shadow-xl"
                >
                  Finalizar Compra
                </button>
                
                <button 
                   onClick={() => navigate('/')}
                   className="bg-gray-700 hover:bg-gray-600 text-white font-black px-8 py-5 rounded-2xl border-b-8 border-gray-900 text-xl transition-transform active:scale-95 uppercase tracking-tighter"
                >
                  Seguir Comprando
                </button>
              </div>
            </footer>
          </>
        )}

      </div>
    </div>
  );
};

export default Carrito;
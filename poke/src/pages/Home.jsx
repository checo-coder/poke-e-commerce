import React, { useEffect, useState } from 'react';

const Home = () => {
  const [pokemonList, setPokemonList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [calidadFiltro, setCalidadFiltro] = useState('todos');

// 2. Crea esta variable para filtrar la lista basándose en el input
const filteredPokemon = pokemonList.filter(p => {
  const coincideNombre = p.nombre.toLowerCase().includes(search.toLowerCase());
  const coincideCalidad = calidadFiltro === 'todos' || p.calidad === calidadFiltro;
  return coincideNombre && coincideCalidad;
});

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        const response = await fetch('http://localhost:4000/pokemon/catalogo');
        const data = await response.json();
        setPokemonList(data.pokemones);
        setLoading(false);
      } catch (error) {
        console.error("Error al cargar el catálogo:", error);
        setLoading(false);
      }
    };
    fetchPokemon();
  }, []);

  if (loading) return (
    <div className="min-h-screen bg-red-600 flex items-center justify-center text-white font-black text-2xl animate-pulse">
      CARGANDO POKÉDEX...
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
        <header className="flex items-center gap-4 mb-10 bg-red-600 p-4 rounded-b-3xl border-b-8 border-red-800 shadow-2xl">
          <div className="w-16 h-16 bg-blue-400 border-4 border-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.8)] animate-pulse"></div>
          <div className="flex gap-2">
            <div className="w-4 h-4 bg-red-400 rounded-full border border-black"></div>
            <div className="w-4 h-4 bg-yellow-400 rounded-full border border-black"></div>
            <div className="w-4 h-4 bg-green-400 rounded-full border border-black"></div>
          </div>
          <h1 className="text-white font-black italic text-3xl ml-4 tracking-tighter">POKÉDEXS</h1>
        </header>
        <div className="max-w-md mx-auto mb-8">
 
</div>
<div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto mb-8">
  {/* Buscador de nombre */}
  <input 
    type="text"
    placeholder="BUSCAR POKÉMON..."
    className="flex-grow p-4 rounded-full border-4 border-gray-800 bg-gray-200 font-black"
    onChange={(e) => setSearch(e.target.value)}
  />

  {/* Desplegable de Calidad */}
  <select 
    className="p-4 rounded-full border-4 border-gray-800 bg-yellow-400 font-black uppercase cursor-pointer outline-none"
    value={calidadFiltro}
    onChange={(e) => setCalidadFiltro(e.target.value)}
  >
    <option value="todos">Todas las Calidades</option>
    <option value="comun">⚪ Común</option>
    <option value="rara">🔵 Rara</option>
    <option value="legendaria">🟡 Legendaria</option>
  </select>
</div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPokemon.map((poke) => (
            <div key={poke.nombre} className="relative bg-red-600 rounded-2xl border-8 border-red-700 shadow-2xl overflow-hidden transform hover:scale-105 transition-transform">
              
              {/* Pantalla del Pokemon */}
              <div className="m-4 bg-gray-200 rounded-xl border-4 border-gray-800 p-4 flex flex-col items-center">
                <div className="bg-cyan-100 w-full rounded-lg border-2 border-gray-400 p-2 shadow-inner">
                  <img src={poke.image} alt={poke.nombre} className="w-40 h-40 mx-auto image-pixelated" />
                </div>
                <h2 className="mt-2 text-2xl font-black uppercase text-gray-800 tracking-widest">{poke.nombre}</h2>
                <div className="flex gap-2 mt-1">
                  {poke.types.map(t => (
                    <span key={t} className="px-3 py-0.5 rounded-full text-[10px] font-bold uppercase bg-gray-800 text-white border border-white">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              

              {/* Pantalla de Estadísticas (Estilo LCD Verde) */}
              <div className="mx-4 mb-4 bg-green-500 rounded-lg border-4 border-gray-800 p-3 font-mono text-xs shadow-inner">
                <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-green-950 font-bold">
                  {poke.stats.map(s => (
                    <div key={s.name} className="flex justify-between border-b border-green-600">
                      <span>{s.name.toUpperCase()}:</span>
                      <span>{s.value}</span>
                    </div>
                  ))}
                  <div className="col-span-2 mt-2 pt-1 border-t border-green-700 flex justify-between">
                    <span>HT: {poke.height / 10}m</span>
                    <span>WT: {poke.weight / 10}kg</span>
                  </div>
                </div>
              </div>
              <div className={`absolute top-2 right-2 px-3 py-1 rounded-full text-[10px] font-black uppercase border-2 border-black shadow-sm
  ${poke.calidad === 'legendaria' ? 'bg-yellow-400 text-black' : 
    poke.calidad === 'rara' ? 'bg-blue-500 text-white' : 'bg-gray-400 text-white'}`}>
  {poke.calidad}
</div>

              {/* Botones Decorativos */}
              <div className="px-4 pb-4 flex justify-between items-center">
                <div className="flex gap-1">
                  <div className="w-8 h-2 bg-blue-800 rounded-full"></div>
                  <div className="w-8 h-2 bg-red-800 rounded-full"></div>
                </div>
                <div className="w-10 h-10 bg-gray-800 rounded-full border-4 border-gray-700 flex items-center justify-center">
                   <div className="w-2 h-2 bg-yellow-400 rounded-full animate-ping"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
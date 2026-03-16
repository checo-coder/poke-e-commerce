import React from 'react';

const PokemonCard = ({ poke, onAdd }) => {
  return (
    <div className="relative bg-red-600 rounded-2xl border-8 border-red-700 shadow-2xl overflow-hidden transform hover:scale-105 transition-transform duration-300">
      
      {/* Pantalla del Pokemon (Marco Gris) */}
      <div className="m-4 bg-gray-200 rounded-xl border-4 border-gray-800 p-4 flex flex-col items-center shadow-inner">
        
        {/* Fondo de la Imagen (Azul claro) */}
        <div className="bg-cyan-100 w-full rounded-lg border-2 border-gray-400 p-2 shadow-inner">
          <img 
            src={poke.image || poke.imagen} 
            alt={poke.nombre} 
            className="w-40 h-40 mx-auto drop-shadow-lg" 
          />
        </div>

        {/* Nombre y Tipos */}
        <h2 className="mt-2 text-2xl font-black uppercase text-gray-800 tracking-widest text-center">
          {poke.nombre}
        </h2>
        
        <div className="flex gap-2 mt-1">
          {poke.types?.map((t, index) => (
            <span key={index} className="px-3 py-0.5 rounded-full text-[10px] font-bold uppercase bg-gray-800 text-white border border-white">
              {t}
            </span>
          ))}
        </div>

        {/* Precio Destacado */}
        <div className="mt-3 bg-red-100 px-4 py-1 rounded-full border-2 border-red-400">
          <p className="font-black text-xl text-red-700">
            ${poke.precio || '100'} <span className="text-xs">Pk$</span>
          </p>
        </div>
      </div>

      {/* Panel de Stats (Estilo GameBoy) */}
      <div className="mx-4 mb-4 bg-green-500 rounded-lg border-4 border-gray-800 p-3 font-mono text-[10px] shadow-inner">
        <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-green-950 font-bold">
          {poke.stats?.map((s, index) => (
            <div key={index} className="flex justify-between border-b border-green-600/50">
              <span>{s.name?.toUpperCase()}:</span>
              <span>{s.value}</span>
            </div>
          ))}
          <div className="col-span-2 mt-1 pt-1 border-t border-green-700 flex justify-between opacity-80">
            <span>HT: {poke.height / 10}m</span>
            <span>WT: {poke.weight / 10}kg</span>
          </div>
        </div>
      </div>

      {/* Badge de Calidad Flotante */}
      <div className={`absolute top-2 right-2 px-3 py-1 rounded-full text-[10px] font-black uppercase border-2 border-black shadow-md
        ${poke.calidad === 'legendaria' ? 'bg-yellow-400 text-black animate-pulse' : 
          poke.calidad === 'rara' ? 'bg-blue-500 text-white' : 'bg-gray-400 text-white'}`}>
        {poke.calidad}
      </div>

      {/* Botón de Acción Condicional */}
      <div className="px-4 pb-4">
        {/* IMPORTANTE: Si 'onAdd' existe (Home), mostramos el botón. 
            Si 'onAdd' es null o no se pasa (Carrito), el botón desaparece.
        */}
        {onAdd ? (
          <button 
            onClick={() => onAdd(poke)}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-black py-3 rounded-xl border-b-4 border-blue-800 active:border-b-0 active:translate-y-1 transition-all uppercase text-xs tracking-widest shadow-lg"
          >
            Añadir al Carrito
          </button>
        ) : (
          <div className="py-2 text-center bg-gray-800/20 rounded-lg border border-dashed border-gray-800/30">
            <span className="text-gray-800/50 font-black text-[10px] uppercase tracking-widest italic">
              En tu mochila
            </span>
          </div>
        )}
      </div>

    </div>
  );
};

export default PokemonCard;
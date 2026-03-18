const SearchPokedex = ({ search, setSearch, calidadFiltro, setCalidadFiltro }) => {
  return (
    <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto mb-12">
      {/* Buscador de nombre */}
      <div className="relative flex-grow">
        <input 
          type="text"
          placeholder="BUSCAR POKÉMON..."
          className="w-full p-4 rounded-xl border-4 border-gray-800 bg-gray-200 font-black placeholder-gray-500 outline-none focus:border-blue-500 transition-all"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="absolute right-4 top-1/2 -translate-y-1/2 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
      </div>

    </div>
  );
};

export default SearchPokedex;
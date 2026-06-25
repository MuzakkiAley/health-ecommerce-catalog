function SearchBar({ searchQuery, onSearchChange, totalResults }) {
  return (
    <div className="relative mb-6">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <span className="text-gray-400 text-lg">🔍</span>
      </div>
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Cari produk kesehatan..."
        className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all"
      />
      {searchQuery && (
        <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
          <span className="text-sm text-gray-400">{totalResults} hasil</span>
          <button
            onClick={() => onSearchChange('')}
            className="ml-2 text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}

export default SearchBar;
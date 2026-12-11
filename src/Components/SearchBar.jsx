
function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search your notes..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full px-4 py-3 rounded-xl
        bg-slate-800 text-white
        border border-slate-700
        placeholder-slate-400
        outline-none
        focus:ring-2 focus:ring-blue-500
        focus:border-blue-500
        transition duration-300
        shadow-md"
      />
    </div>
  );
}

export default SearchBar;

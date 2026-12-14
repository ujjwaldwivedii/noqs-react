function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <label htmlFor="menu-search">Search the menu</label>
      <input
        id="menu-search"
        type="search"
        placeholder="Search by name or category…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;
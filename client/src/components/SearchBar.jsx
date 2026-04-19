export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar" id="search-bar">
      <span className="search-icon">🔍</span>
      <input
        type="text"
        placeholder="Search groceries..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

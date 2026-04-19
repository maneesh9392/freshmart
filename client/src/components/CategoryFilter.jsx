export default function CategoryFilter({ categories, active, onSelect }) {
  return (
    <div className="categories" id="category-filter">
      <button
        className={`category-btn ${!active ? 'active' : ''}`}
        onClick={() => onSelect(null)}
      >
        All
      </button>
      {categories.map(cat => (
        <button
          key={cat.name}
          className={`category-btn ${active === cat.name ? 'active' : ''}`}
          onClick={() => onSelect(cat.name)}
        >
          {cat.name} ({cat.count})
        </button>
      ))}
    </div>
  );
}

import { useState, useEffect } from 'react';
import { productsAPI } from '../api/api';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productsAPI.getCategories().then(setCategories).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const fetchProducts = search
      ? productsAPI.search(search)
      : productsAPI.getAll(activeCategory);
    fetchProducts.then(setProducts).catch(() => {}).finally(() => setLoading(false));
  }, [activeCategory, search]);

  const handleSearch = (val) => {
    setSearch(val);
    if (val) setActiveCategory(null);
  };

  const handleCategory = (cat) => {
    setActiveCategory(cat);
    setSearch('');
  };

  return (
    <div className="page page-enter">
      <div className="hero">
        <h1>Fresh Groceries,<br /><span className="highlight">Delivered to You</span></h1>
        <p>Shop premium produce, dairy, bakery, and more — all from the comfort of your home.</p>
        <SearchBar value={search} onChange={handleSearch} />
      </div>
      <div className="container">
        <CategoryFilter categories={categories} active={activeCategory} onSelect={handleCategory} />
        {loading ? (
          <div className="spinner"></div>
        ) : products.length === 0 ? (
          <div className="empty-state">
            <div className="icon">🔍</div>
            <h2>No products found</h2>
            <p>Try a different search or category</p>
          </div>
        ) : (
          <div className="product-grid">
            {products.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}

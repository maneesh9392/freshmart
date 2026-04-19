import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { user } = useAuth();
  const { addItem } = useCart();

  const handleAdd = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) return;
    try { await addItem(product.id); } catch {}
  };

  return (
    <Link to={`/product/${product.id}`} className="product-card" id={`product-${product.id}`}>
      <div className="product-card-emoji">{product.emoji}</div>
      <div className="product-card-body">
        <span className="product-card-category">{product.category}</span>
        <h3 className="product-card-name">{product.name}</h3>
        <p className="product-card-desc">{product.description}</p>
        <div className="product-card-footer">
          <span className="product-card-price">
            ${product.price.toFixed(2)} <span className="unit">/{product.unit}</span>
          </span>
          <span className="product-card-rating">⭐ {product.rating}</span>
        </div>
        {user && (
          <button className="btn btn-primary btn-sm btn-block" style={{ marginTop: '0.75rem' }} onClick={handleAdd}>
            + Add to Cart
          </button>
        )}
      </div>
    </Link>
  );
}

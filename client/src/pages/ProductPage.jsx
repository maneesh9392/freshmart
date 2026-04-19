import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { productsAPI } from '../api/api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function ProductPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setLoading(true);
    productsAPI.getById(id).then(setProduct).catch(() => {}).finally(() => setLoading(false));
  }, [id]);

  const handleAdd = async () => {
    try {
      await addItem(product.id, qty);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch {}
  };

  if (loading) return <div className="page"><div className="spinner"></div></div>;
  if (!product) return <div className="page container"><div className="empty-state"><div className="icon">😕</div><h2>Product not found</h2><Link to="/" className="btn btn-primary">Back to Shop</Link></div></div>;

  return (
    <div className="page page-enter">
      <div className="container">
        <div style={{ marginBottom: '1.5rem' }}>
          <Link to="/" style={{ color: 'var(--text-3)', fontSize: '0.85rem' }}>← Back to shop</Link>
        </div>
        <div className="product-detail">
          <div className="product-detail-emoji">{product.emoji}</div>
          <div className="product-detail-info">
            <span className="category-tag">{product.category}</span>
            <h1>{product.name}</h1>
            <div className="rating">⭐ {product.rating} rating</div>
            <p className="price">${product.price.toFixed(2)} <span className="unit">/ {product.unit}</span></p>
            <p className="description">{product.description}</p>
            {user ? (
              <>
                <div className="quantity-selector">
                  <span>Quantity:</span>
                  <div className="qty-controls">
                    <button className="btn-icon" onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
                    <span className="qty">{qty}</span>
                    <button className="btn-icon" onClick={() => setQty(q => q + 1)}>+</button>
                  </div>
                </div>
                <button className="btn btn-primary btn-lg" onClick={handleAdd}>
                  {added ? '✓ Added!' : `Add to Cart — $${(product.price * qty).toFixed(2)}`}
                </button>
              </>
            ) : (
              <Link to="/login" className="btn btn-primary btn-lg">Sign in to purchase</Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

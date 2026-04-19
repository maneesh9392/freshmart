export default function CartItem({ item, onUpdate, onRemove }) {
  const { product, quantity } = item;
  if (!product) return null;

  return (
    <div className="cart-item" id={`cart-item-${product.id}`}>
      <span className="cart-item-emoji">{product.emoji}</span>
      <div className="cart-item-info">
        <div className="cart-item-name">{product.name}</div>
        <div className="cart-item-price">${product.price.toFixed(2)} / {product.unit}</div>
      </div>
      <div className="cart-item-controls">
        <button className="btn-icon" onClick={() => onUpdate(product.id, quantity - 1)} disabled={quantity <= 1}>−</button>
        <span className="cart-item-qty">{quantity}</span>
        <button className="btn-icon" onClick={() => onUpdate(product.id, quantity + 1)}>+</button>
      </div>
      <span className="cart-item-total">${(product.price * quantity).toFixed(2)}</span>
      <button className="btn-icon" onClick={() => onRemove(product.id)} title="Remove" style={{ color: 'var(--danger)' }}>✕</button>
    </div>
  );
}

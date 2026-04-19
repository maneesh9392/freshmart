import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import OrderSummary from '../components/OrderSummary';

export default function CartPage() {
  const { items, updateItem, removeItem, clearCart, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="page page-enter">
        <div className="container">
          <div className="empty-state">
            <div className="icon">🛒</div>
            <h2>Your cart is empty</h2>
            <p>Add some fresh groceries to get started!</p>
            <Link to="/" className="btn btn-primary btn-lg">Browse Products</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page page-enter">
      <div className="container cart-page">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h1>Shopping Cart</h1>
          <button className="btn btn-danger btn-sm" onClick={clearCart}>Clear Cart</button>
        </div>
        <div className="cart-layout">
          <div className="cart-items">
            {items.map(item => (
              <CartItem key={item.productId} item={item} onUpdate={updateItem} onRemove={removeItem} />
            ))}
          </div>
          <OrderSummary items={items} totalPrice={totalPrice}>
            <Link to="/checkout" className="btn btn-primary btn-block btn-lg" style={{ marginTop: '1.5rem' }}>
              Proceed to Checkout
            </Link>
          </OrderSummary>
        </div>
      </div>
    </div>
  );
}

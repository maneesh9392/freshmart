import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ordersAPI } from '../api/api';
import OrderSummary from '../components/OrderSummary';
import PaymentForm from '../components/PaymentForm';

export default function CheckoutPage() {
  const { user } = useAuth();
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [customer, setCustomer] = useState({
    name: user?.name || '',
    address: user?.address || '',
    phone: user?.phone || '',
  });
  const [payment, setPayment] = useState({ valid: false, last4: '', method: 'card' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const updateCustomer = (field) => (e) => setCustomer({ ...customer, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!customer.name || !customer.address) {
      setError('Name and address are required');
      return;
    }
    if (!payment.valid) {
      setError('Please enter valid payment details');
      return;
    }
    setLoading(true);
    try {
      const order = await ordersAPI.place(customer, payment);
      navigate(`/order/${order.id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="page page-enter">
      <div className="container checkout-page">
        <h1>Checkout</h1>
        <form onSubmit={handleSubmit}>
          <div className="checkout-layout">
            <div>
              <div className="checkout-section">
                <h2>📦 Delivery Information</h2>
                <div className="form-group">
                  <label htmlFor="checkout-name">Full Name</label>
                  <input id="checkout-name" type="text" value={customer.name} onChange={updateCustomer('name')} required />
                </div>
                <div className="form-group">
                  <label htmlFor="checkout-address">Delivery Address</label>
                  <input id="checkout-address" type="text" value={customer.address} onChange={updateCustomer('address')} required />
                </div>
                <div className="form-group">
                  <label htmlFor="checkout-phone">Phone Number</label>
                  <input id="checkout-phone" type="tel" value={customer.phone} onChange={updateCustomer('phone')} />
                </div>
              </div>
              <div className="checkout-section">
                <h2>💳 Payment</h2>
                <PaymentForm onPaymentData={setPayment} error="" />
              </div>
              {error && <div className="alert alert-error">⚠️ {error}</div>}
            </div>
            <OrderSummary items={items} totalPrice={totalPrice}>
              <div style={{ marginTop: '1rem', fontSize: '0.8rem', color: 'var(--text-3)', textAlign: 'center' }}>
                {items.map(i => (
                  <div key={i.productId} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.3rem 0' }}>
                    <span>{i.product?.emoji} {i.product?.name} × {i.quantity}</span>
                    <span>${((i.product?.price || 0) * i.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <button type="submit" className="btn btn-primary btn-block btn-lg" style={{ marginTop: '1.5rem' }} disabled={loading}>
                {loading ? 'Placing Order...' : 'Place Order'}
              </button>
            </OrderSummary>
          </div>
        </form>
      </div>
    </div>
  );
}

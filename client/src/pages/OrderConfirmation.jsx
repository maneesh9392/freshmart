import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ordersAPI } from '../api/api';

export default function OrderConfirmation() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    ordersAPI.getById(id).then(setOrder).catch(() => {}).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="page"><div className="spinner"></div></div>;
  if (!order) return <div className="page container"><div className="empty-state"><div className="icon">😕</div><h2>Order not found</h2></div></div>;

  return (
    <div className="page page-enter">
      <div className="container confirmation-page">
        <div className="confirmation-icon">✅</div>
        <h1>Order Confirmed!</h1>
        <p className="subtitle">Thank you for your order. Your groceries are on the way!</p>

        <div className="order-details">
          <h2>🧾 Order #{order.id}</h2>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '0.85rem', color: 'var(--text-2)' }}>
            <span>{new Date(order.createdAt).toLocaleDateString('en-US', { dateStyle: 'long' })}</span>
            <span style={{ color: 'var(--success)', fontWeight: 600 }}>● {order.status}</span>
          </div>
          {order.items.map((item, i) => (
            <div className="order-item" key={i}>
              <span>{item.emoji} {item.name} × {item.quantity}</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div style={{ borderTop: '1px solid var(--glass-border)', marginTop: '0.75rem', paddingTop: '0.75rem', display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.1rem' }}>
            <span>Total</span>
            <span>${order.total.toFixed(2)}</span>
          </div>
        </div>

        <div className="order-details" style={{ marginTop: '1rem' }}>
          <h2>💳 Payment</h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-2)' }}>
            Card ending in •••• {order.payment.last4} — <span style={{ color: 'var(--success)' }}>Paid</span>
          </p>
        </div>

        <div className="order-details" style={{ marginTop: '1rem' }}>
          <h2>📦 Delivery to</h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-2)' }}>
            {order.customer.name}<br />
            {order.customer.address}<br />
            {order.customer.phone}
          </p>
        </div>

        <Link to="/" className="btn btn-primary btn-lg" style={{ marginTop: '2rem' }}>
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

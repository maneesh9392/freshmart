export default function OrderSummary({ items, totalPrice, children }) {
  const subtotal = totalPrice;
  const delivery = subtotal > 35 ? 0 : 4.99;
  const tax = Math.round(subtotal * 0.08 * 100) / 100;
  const total = Math.round((subtotal + delivery + tax) * 100) / 100;

  return (
    <div className="order-summary" id="order-summary">
      <h2>Order Summary</h2>
      <div className="summary-row">
        <span>Subtotal ({items.length} items)</span>
        <span>${subtotal.toFixed(2)}</span>
      </div>
      <div className="summary-row">
        <span>Delivery</span>
        <span>{delivery === 0 ? <span className="savings">FREE</span> : `$${delivery.toFixed(2)}`}</span>
      </div>
      <div className="summary-row">
        <span>Tax</span>
        <span>${tax.toFixed(2)}</span>
      </div>
      <div className="summary-row total">
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </div>
      {delivery === 0 && (
        <div style={{ textAlign: 'center', marginTop: '0.75rem', fontSize: '0.8rem', color: 'var(--success)' }}>
          🎉 You saved $4.99 on delivery!
        </div>
      )}
      {children}
    </div>
  );
}

export function calcTotal(totalPrice) {
  const delivery = totalPrice > 35 ? 0 : 4.99;
  const tax = Math.round(totalPrice * 0.08 * 100) / 100;
  return Math.round((totalPrice + delivery + tax) * 100) / 100;
}

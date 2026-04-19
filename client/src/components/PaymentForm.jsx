import { useState } from 'react';

function luhnCheck(num) {
  const digits = num.replace(/\s/g, '').split('').reverse().map(Number);
  let sum = 0;
  for (let i = 0; i < digits.length; i++) {
    let d = digits[i];
    if (i % 2 === 1) { d *= 2; if (d > 9) d -= 9; }
    sum += d;
  }
  return sum % 10 === 0;
}

function detectCardType(num) {
  const n = num.replace(/\s/g, '');
  if (/^4/.test(n)) return 'visa';
  if (/^5[1-5]/.test(n)) return 'mastercard';
  if (/^3[47]/.test(n)) return 'amex';
  return null;
}

function formatCardNumber(val) {
  const n = val.replace(/\D/g, '').slice(0, 16);
  return n.replace(/(.{4})/g, '$1 ').trim();
}

export default function PaymentForm({ onPaymentData, error }) {
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardError, setCardError] = useState('');

  const cardType = detectCardType(cardNumber);
  const cardIcons = { visa: '💳', mastercard: '💳', amex: '💳' };

  const handleCardChange = (e) => {
    const formatted = formatCardNumber(e.target.value);
    setCardNumber(formatted);
    setCardError('');
    emitData(formatted, expiry, cvv);
  };

  const handleExpiryChange = (e) => {
    let val = e.target.value.replace(/\D/g, '').slice(0, 4);
    if (val.length >= 3) val = val.slice(0, 2) + '/' + val.slice(2);
    setExpiry(val);
    emitData(cardNumber, val, cvv);
  };

  const handleCvvChange = (e) => {
    const val = e.target.value.replace(/\D/g, '').slice(0, 4);
    setCvv(val);
    emitData(cardNumber, expiry, val);
  };

  const emitData = (cn, ex, cv) => {
    const raw = cn.replace(/\s/g, '');
    const valid = raw.length >= 13 && luhnCheck(cn) && ex.length >= 4 && cv.length >= 3;
    onPaymentData({
      valid,
      last4: raw.slice(-4),
      method: 'card',
      cardType: detectCardType(cn)
    });
  };

  const handleBlur = () => {
    const raw = cardNumber.replace(/\s/g, '');
    if (raw.length >= 13 && !luhnCheck(cardNumber)) {
      setCardError('Invalid card number');
    }
  };

  return (
    <div className="payment-form" id="payment-form">
      <div className="card-icons">
        <span className={`card-icon ${cardType === 'visa' ? 'active' : ''}`} title="Visa">💙</span>
        <span className={`card-icon ${cardType === 'mastercard' ? 'active' : ''}`} title="Mastercard">🧡</span>
        <span className={`card-icon ${cardType === 'amex' ? 'active' : ''}`} title="Amex">💚</span>
      </div>
      <div className="form-group">
        <label>Card Number</label>
        <div className="card-number-input">
          <input
            type="text"
            placeholder="4242 4242 4242 4242"
            value={cardNumber}
            onChange={handleCardChange}
            onBlur={handleBlur}
            id="card-number"
          />
          {cardType && <span className="card-type-badge">{cardType === 'visa' ? '🔵' : cardType === 'mastercard' ? '🟠' : '🟢'}</span>}
        </div>
        {cardError && <div className="form-error">{cardError}</div>}
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Expiry Date</label>
          <input type="text" placeholder="MM/YY" value={expiry} onChange={handleExpiryChange} id="card-expiry" />
        </div>
        <div className="form-group">
          <label>CVV</label>
          <input type="text" placeholder="123" value={cvv} onChange={handleCvvChange} id="card-cvv" />
        </div>
      </div>
      {error && <div className="form-error">{error}</div>}
    </div>
  );
}

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', address: '', phone: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(form);
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card page-enter">
        <h1>Create Account</h1>
        <p className="subtitle">Join FreshCart for fresh groceries delivered</p>
        {error && <div className="alert alert-error">⚠️ {error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="reg-name">Full Name</label>
            <input id="reg-name" type="text" placeholder="John Doe" value={form.name} onChange={update('name')} required />
          </div>
          <div className="form-group">
            <label htmlFor="reg-email">Email</label>
            <input id="reg-email" type="email" placeholder="you@example.com" value={form.email} onChange={update('email')} required />
          </div>
          <div className="form-group">
            <label htmlFor="reg-password">Password</label>
            <input id="reg-password" type="password" placeholder="Min 6 characters" value={form.password} onChange={update('password')} required minLength={6} />
          </div>
          <div className="form-group">
            <label htmlFor="reg-address">Delivery Address</label>
            <input id="reg-address" type="text" placeholder="123 Main St, City" value={form.address} onChange={update('address')} />
          </div>
          <div className="form-group">
            <label htmlFor="reg-phone">Phone</label>
            <input id="reg-phone" type="tel" placeholder="555-0123" value={form.phone} onChange={update('phone')} />
          </div>
          <button type="submit" className="btn btn-primary btn-block btn-lg" disabled={loading}>
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>
        <p className="auth-link">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}

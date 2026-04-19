const API_BASE = '/api';

function getToken() {
  return localStorage.getItem('freshcart_token');
}

async function request(endpoint, options = {}) {
  const token = getToken();
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${endpoint}`, { ...options, headers });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

// Auth
export const authAPI = {
  register: (body) => request('/auth/register', { method: 'POST', body: JSON.stringify(body) }),
  login: (body) => request('/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  me: () => request('/auth/me'),
};

// Products
export const productsAPI = {
  getAll: (category) => request(`/products${category ? `?category=${category}` : ''}`),
  getById: (id) => request(`/products/${id}`),
  search: (q) => request(`/products?q=${encodeURIComponent(q)}`),
  getCategories: () => request('/categories'),
};

// Cart
export const cartAPI = {
  get: () => request('/cart'),
  add: (productId, quantity = 1) => request('/cart', { method: 'POST', body: JSON.stringify({ productId, quantity }) }),
  update: (productId, quantity) => request(`/cart/${productId}`, { method: 'PUT', body: JSON.stringify({ quantity }) }),
  remove: (productId) => request(`/cart/${productId}`, { method: 'DELETE' }),
  clear: () => request('/cart', { method: 'DELETE' }),
};

// Orders
export const ordersAPI = {
  place: (customer, payment) => request('/orders', { method: 'POST', body: JSON.stringify({ customer, payment }) }),
  getAll: () => request('/orders'),
  getById: (id) => request(`/orders/${id}`),
};

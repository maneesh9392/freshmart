// Per-user carts stored in memory
const carts = {};

const cartStore = {
  getCart(userId) {
    return carts[userId] || [];
  },

  addItem(userId, productId, quantity = 1) {
    if (!carts[userId]) carts[userId] = [];
    const existing = carts[userId].find(i => i.productId === productId);
    if (existing) {
      existing.quantity += quantity;
    } else {
      carts[userId].push({ productId, quantity });
    }
    return carts[userId];
  },

  updateItem(userId, productId, quantity) {
    if (!carts[userId]) return [];
    const pid = parseInt(productId);
    const item = carts[userId].find(i => i.productId === pid);
    if (item) {
      if (quantity <= 0) {
        carts[userId] = carts[userId].filter(i => i.productId !== pid);
      } else {
        item.quantity = quantity;
      }
    }
    return carts[userId];
  },

  removeItem(userId, productId) {
    if (!carts[userId]) return [];
    const pid = parseInt(productId);
    carts[userId] = carts[userId].filter(i => i.productId !== pid);
    return carts[userId];
  },

  clearCart(userId) {
    carts[userId] = [];
    return [];
  }
};

module.exports = cartStore;

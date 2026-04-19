const orders = {};
let nextOrderId = 1;

const orderStore = {
  create(userId, items, total, customer, payment) {
    const order = {
      id: `ORD-${String(nextOrderId++).padStart(3, '0')}`,
      userId,
      items,
      total,
      status: 'confirmed',
      payment: {
        method: payment.method || 'card',
        last4: payment.last4 || '0000',
        status: 'paid'
      },
      customer,
      createdAt: new Date().toISOString()
    };
    if (!orders[userId]) orders[userId] = [];
    orders[userId].push(order);
    return order;
  },

  getByUser(userId) {
    return orders[userId] || [];
  },

  getById(userId, orderId) {
    const userOrders = orders[userId] || [];
    return userOrders.find(o => o.id === orderId);
  }
};

module.exports = orderStore;

const bcrypt = require('bcryptjs');

let users = [];
let nextId = 1;

const userStore = {
  findByEmail(email) {
    return users.find(u => u.email === email);
  },

  findById(id) {
    const user = users.find(u => u.id === id);
    if (user) {
      const { password, ...safe } = user;
      return safe;
    }
    return null;
  },

  async create({ name, email, password, address, phone }) {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = {
      id: `USR-${String(nextId++).padStart(3, '0')}`,
      name,
      email,
      password: hashedPassword,
      address: address || '',
      phone: phone || '',
      createdAt: new Date().toISOString()
    };
    users.push(user);
    const { password: _, ...safe } = user;
    return safe;
  },

  async verifyPassword(plain, hashed) {
    return bcrypt.compare(plain, hashed);
  }
};

module.exports = userStore;

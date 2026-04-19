const products = require('../data/products.json');

const productStore = {
  getAll(category) {
    if (category) {
      return products.filter(p => p.category === category);
    }
    return products;
  },

  getById(id) {
    return products.find(p => p.id === parseInt(id));
  },

  getCategories() {
    const cats = [...new Set(products.map(p => p.category))];
    return cats.map(c => ({
      name: c,
      count: products.filter(p => p.category === c).length
    }));
  },

  search(query) {
    const q = query.toLowerCase();
    return products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }
};

module.exports = productStore;

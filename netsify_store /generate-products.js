const fs = require('fs');

const categories = ['Phones', 'Laptops', 'Clothes', 'Groceries', 'Medicines'];

let products = [];
let id = 1;

categories.forEach(cat => {
  for (let i = 1; i <= 20; i++) {
    products.push({
      id: id++,
      name: `${cat} Product ${i}`,
      category: cat,
      price: (Math.random() * 1000 + 100).toFixed(2),
      image: `images/placeholder.jpg`
    });
  }
});

fs.writeFileSync('products.json', JSON.stringify(products, null, 2));
console.log('✅ products.json created with sample data!');

// script.js for Netsify Store

let allProducts = [];

// Fetch products from backend
fetch('/api/products')
  .then(res => res.json())
  .then(data => {
    allProducts = data;
    displayProducts(allProducts);
  });

// Display products function
function displayProducts(products) {
  const container = document.getElementById('products-container');
  container.innerHTML = '';
  products.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>Category: ${p.category}</p>
      <p>Price: $${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    container.appendChild(card);
  });
}

// Category filter
function filterCategory(category) {
  if(category === 'All'){
    displayProducts(allProducts);
  } else {
    const filtered = allProducts.filter(p => p.category === category);
    displayProducts(filtered);
  }
}

// Cart functions
function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem('cart') || '[]');
  cart.push(id);
  localStorage.setItem('cart', JSON.stringify(cart));
  alert('Product added to cart!');
}

function loadCart() {
  let cart = JSON.parse(localStorage.getItem('cart') || '[]');
  fetch('/api/products')
    .then(res => res.json())
    .then(products => {
      const container = document.getElementById('cart-container');
      container.innerHTML = '';
      let total = 0;
      cart.forEach(id => {
        const p = products.find(prod => prod.id == id);
        if(p){
          total += p.price;
          const div = document.createElement('div');
          div.className = 'cart-item';
          div.innerHTML = `<p>${p.name} - $${p.price}</p>`;
          container.appendChild(div);
        }
      });
      document.getElementById('total-price').innerText = `Total: $${total}`;
    });
}

// Sell page submission
function submitProduct() {
  const name = document.getElementById('product-name').value;
  const category = document.getElementById('product-category').value;
  const price = parseFloat(document.getElementById('product-price').value);
  const image = document.getElementById('product-image').value;

  const newProduct = { id: Date.now(), name, category, price, image };

  fetch('/api/products', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newProduct)
  })
  .then(res => res.json())
  .then(response => {
    alert(response.message);
    document.getElementById('product-name').value = '';
    document.getElementById('product-category').value = '';
    document.getElementById('product-price').value = '';
    document.getElementById('product-image').value = '';
  })
};

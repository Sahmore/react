const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.get('/api/products', (req, res) => res.json(products));

// Dummy database
let products = [
  { id: 1, name: "Product A", quantity: 10 },
  { id: 2, name: "Product B", quantity: 15 }
];

let customers = [];
let sales = [];

// Routes
app.get('/api/products', (req, res) => res.json(products));
app.get('/api/customers', (req, res) => res.json(customers));
app.get('/api/sales', (req, res) => res.json(sales));

// Add customer
app.post('/api/customers', (req, res) => {
  const { name, email, phone } = req.body;
  const newCustomer = { id: customers.length + 1, name, email, phone };
  customers.push(newCustomer);
  res.status(201).json({ message: 'Customer added', customer: newCustomer });
});

// Record sale
app.post('/api/sales', (req, res) => {
  const { productId, quantity, name } = req.body;
  const product = products.find(p => p.id === Number(productId));
  if (!product) return res.status(404).json({ error: "Product not found" });
  product.quantity -= Number(quantity);
  const newSale = { id: Date.now(), productId, quantity, name, date: new Date() };
  sales.push(newSale);
  res.status(201).json({ message: 'Sale recorded', sale: newSale });
});

// Update product
app.put('/api/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex(p => p.id === id);
  if (index === -1) return res.status(404).json({ error: 'Product not found' });
  products[index] = req.body;
  res.json(products[index]);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

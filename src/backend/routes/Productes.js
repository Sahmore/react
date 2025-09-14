
const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();

const DB_PATH = path.join(__dirname, '..', 'db.json');

const readDB = () => JSON.parse(fs.readFileSync(DB_PATH));

const writeDB = (data) => fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));


router.get('/', (req, res) => {
  const db = readDB();
  res.json(db.products);
});

router.post('/', (req, res) => {
  const db = readDB();
  const { name, description, category, price, quantity } = req.body;

  if (!name || !price || !quantity) {
    return res.status(400).json({ message: 'Name, price, and quantity are required.' });
  }

  const newProduct = {
    id: Date.now(),
    name,
    description,
    category,
    price: parseFloat(price),
    quantity: parseInt(quantity)
  };

  db.products.push(newProduct);
  writeDB(db);
  res.status(201).json(newProduct);
});

router.put('/:id', (req, res) => {
  const db = readDB();
  const id = parseInt(req.params.id);
  const index = db.products.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Product not found' });
  }

  db.products[index] = {
    ...db.products[index],
    ...req.body,
    price: parseFloat(req.body.price),
    quantity: parseInt(req.body.quantity)
  };

  writeDB(db);
  res.json(db.products[index]);
});

router.delete('/:id', (req, res) => {
  const db = readDB();
  const id = parseInt(req.params.id);
  const originalLength = db.products.length;

  db.products = db.products.filter(p => p.id !== id);

  if (db.products.length === originalLength) {
    return res.status(404).json({ message: 'Product not found' });
  }

  writeDB(db);
  res.json({ message: 'Product deleted successfully' });
});

router.patch('/:id/stock', (req, res) => {
  const db = readDB();
  const id = parseInt(req.params.id);
  const { change } = req.body;

  const product = db.products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  const newQty = product.quantity + parseInt(change);
  if (newQty < 0) {
    return res.status(400).json({ message: 'Insufficient stock' });
  }

  product.quantity = newQty;
  writeDB(db);
  res.json(product);
});

module.exports = router;

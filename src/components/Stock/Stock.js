// src/Stock/Stock.js
import React, { useState } from 'react';
import './Stock.css';

const Stock = ({ products, onUpdateStock }) => {
  const [selectedProductId, setSelectedProductId] = useState('');
  const [quantityChange, setQuantityChange] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedProductId || !quantityChange) return;

    const change = parseInt(quantityChange, 10);
    onUpdateStock(parseInt(selectedProductId, 10), change);

    // Reset form
    setSelectedProductId('');
    setQuantityChange('');
  };

  return (
    <section className="stock">
      <h2>Stock Management</h2>
      <form onSubmit={handleSubmit}>
        <h3>Update Stock Level</h3>
        <div>
          <label htmlFor="product-select">Select Product: </label>
          <select
            id="product-select"
            value={selectedProductId}
            onChange={(e) => setSelectedProductId(e.target.value)}
            required
          >
            <option value="">-- Choose a Product --</option>
            {products.map(product => (
              <option key={product.id} value={product.id}>
                {product.name} (Current: {product.stockQuantity})
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="quantity-change">Quantity Change: </label>
          <input
            id="quantity-change"
            type="number"
            value={quantityChange}
            onChange={(e) => setQuantityChange(e.target.value)}
            placeholder="e.g., 10 or -5"
            required
          />
          <small>Use positive number to add stock, negative to deduct.</small>
        </div>
        <button type="submit">Update Stock</button>
      </form>
    </section>
  );
};

export default Stock;
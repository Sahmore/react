import React, { useState } from 'react';
import './Sales.css';

const Sales = ({ products, customers, onRecordSale }) => {
  
  const [newSale, setNewSale] = useState({
    productId: '',
    customerId: '',
    quantity: 1, 
    salePrice: 0 
  });

  const selectedProduct = products.find(p => p.id === parseInt(newSale.productId));
  
  const totalPrice = selectedProduct ? (selectedProduct.price * newSale.quantity).toFixed(2) : '0.00';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newSale.productId || !newSale.customerId || newSale.quantity < 1) {
      alert('Please fill out all fields with valid values.');
      return;
    }

    if (selectedProduct.stockQuantity < newSale.quantity) {
      alert(`Not enough stock! Only ${selectedProduct.stockQuantity} units available.`);
      return;
    }

    const saleToRecord = {
      ...newSale,
      productId: parseInt(newSale.productId),
      customerId: parseInt(newSale.customerId),
      quantity: parseInt(newSale.quantity),
      salePrice: selectedProduct.price 
    };

    onRecordSale(saleToRecord);

    setNewSale({
      productId: '',
      customerId: '',
      quantity: 1,
      salePrice: 0
    });

    alert('Sale recorded successfully!');
  };

  return (
    <section className="sales">
      <h2>Record a New Sale</h2>

      <form onSubmit={handleSubmit} className="sale-form">
        <div className="form-group">
          <label htmlFor="customer-select">Customer: </label>
          <select
            id="customer-select"
            value={newSale.customerId}
            onChange={(e) => setNewSale({ ...newSale, customerId: e.target.value })}
            required
          >
            <option value="">-- Select a Customer --</option>
            {customers.map(customer => (
              <option key={customer.id} value={customer.id}>
                {customer.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="product-select">Product: </label>
          <select
            id="product-select"
            value={newSale.productId}
            onChange={(e) => setNewSale({ ...newSale, productId: e.target.value })}
            required
          >
            <option value="">-- Select a Product --</option>
            {products
              .filter(product => product.stockQuantity > 0) // Only show products in stock
              .map(product => (
                <option key={product.id} value={product.id}>
                  {product.name} (${product.price}, Stock: {product.stockQuantity})
                </option>
              ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="quantity">Quantity: </label>
          <input
            id="quantity"
            type="number"
            min="1"
            value={newSale.quantity}
            onChange={(e) => setNewSale({ ...newSale, quantity: e.target.value })}
            required
          />
        </div>

        <div className="form-group">
          <label>Unit Price: </label>
          <span>${selectedProduct ? selectedProduct.price.toFixed(2) : '0.00'}</span>
        </div>

        <div className="form-group">
          <label>Total Price: </label>
          <span>${totalPrice}</span>
        </div>

        <button type="submit">Complete Sale</button>
      </form>
    </section>
  );
};

export default Sales;
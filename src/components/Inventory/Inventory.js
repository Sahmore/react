// src/Inventory/Inventory.js
import React, { useState } from 'react';
import './Inventory.css';

const Inventory = ({ products, onAddProduct, onDeleteProduct, onEditProduct, onUpdateStock }) => {
  // State for the form to add a new product
  const [newProduct, setNewProduct] = useState({
    name: '', description: '', category: '', price: '', initialQuantity: ''
  });
  // State for editing an existing product
  const [editingProduct, setEditingProduct] = useState(null);

  const handleAddSubmit = (e) => {
    e.preventDefault();
    onAddProduct({
      ...newProduct,
      price: parseFloat(newProduct.price),
      stockQuantity: parseInt(newProduct.initialQuantity, 10)
    });
    // Reset form
    setNewProduct({ name: '', description: '', category: '', price: '', initialQuantity: '' });
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    onEditProduct(editingProduct);
    setEditingProduct(null); // Exit edit mode
  };

  return (
    <section className="inventory">
      <h2>Product Inventory</h2>

      {/* Form to Add New Product */}
      <form onSubmit={handleAddSubmit} className="product-form">
        <h3>Add New Product</h3>
        <input
          type="text"
          placeholder="Product Name"
          value={newProduct.name}
          onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
          required
        />
        <textarea
          placeholder="Description"
          value={newProduct.description}
          onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
        />
        <input
          type="text"
          placeholder="Category (e.g., Food, Beverage)"
          value={newProduct.category}
          onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
          required
        />
        <input
          type="number"
          step="0.01"
          placeholder="Price"
          value={newProduct.price}
          onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
          required
        />
        <input
          type="number"
          placeholder="Initial Quantity"
          value={newProduct.initialQuantity}
          onChange={(e) => setNewProduct({...newProduct, initialQuantity: e.target.value})}
          required
        />
        <button type="submit">Add Product</button>
      </form>

      {/* Product List with Edit/Delete Options */}
      <div className="product-list">
        <h3>Product List</h3>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock Qty</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product.id}>
                {editingProduct && editingProduct.id === product.id ? (
                  // Edit Form embedded in the table
                  <>
                    <td>
                      <input
                        type="text"
                        value={editingProduct.name}
                        onChange={(e) => setEditingProduct({...editingProduct, name: e.target.value})}
                      />
                    </td>
                    <td>
                      <input
                        type="text"
                        value={editingProduct.category}
                        onChange={(e) => setEditingProduct({...editingProduct, category: e.target.value})}
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        step="0.01"
                        value={editingProduct.price}
                        onChange={(e) => setEditingProduct({...editingProduct, price: parseFloat(e.target.value)})}
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        value={editingProduct.stockQuantity}
                        onChange={(e) => setEditingProduct({...editingProduct, stockQuantity: parseInt(e.target.value, 10)})}
                      />
                    </td>
                    <td>
                      <button onClick={handleEditSubmit}>Save</button>
                      <button onClick={() => setEditingProduct(null)}>Cancel</button>
                    </td>
                  </>
                ) : (
                  // Read-only View
                  <>
                    <td>{product.name}</td>
                    <td>{product.category}</td>
                    <td>${product.price.toFixed(2)}</td>
                    <td>{product.stockQuantity}</td>
                    <td>
                      <button onClick={() => setEditingProduct({...product})}>Edit</button>
                      <button onClick={() => onDeleteProduct(product.id)}>Delete</button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default Inventory;
// src/Reports/Reports.js
import React from 'react';
import './Reports.css';

const Reports = ({ products }) => {
  // Example: List low stock products in the reports section too
  const lowStockProducts = products.filter(p => p.stockQuantity <= 10);

  return (
    <section className="reports">
      <h2>Reports</h2>
      <div>
        <h3>Low Stock Report</h3>
        <ul>
          {lowStockProducts.map(product => (
            <li key={product.id}>
              {product.name} - {product.stockQuantity} left
            </li>
          ))}
        </ul>
        {lowStockProducts.length === 0 && <p>No products are low on stock.</p>}
      </div>
    </section>
  );
};

export default Reports;
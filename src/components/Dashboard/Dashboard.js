import React from 'react';
import './Dashboard.css';

const Dashboard = ({ products, customers, sales }) => {
  const totalProducts = products.length;
  const totalCustomers = customers.length;
  const lowStockCount = products.filter(p => p.stockQuantity <= 10).length;

  return (
    <section className="dashboard">
      <h2>Dashboard Overview</h2>
      <div className="stats">
        <div className="stat-card">
          <h3>Total Products</h3>
          <p>{totalProducts}</p>
        </div>
        <div className="stat-card">
          <h3>Total Customers</h3>
          <p>{totalCustomers}</p>
        </div>
        <div className="stat-card">
          <h3>Low Stock Items</h3>
          <p>{lowStockCount}</p>
        </div>
        {/* <div className="stat-card">
          <h3>Total Sales</h3>
          <p>{totalSales}</p>
        </div> */}
      </div>
    </section>
  );
};

export default Dashboard;
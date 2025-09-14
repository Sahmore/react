
import React from 'react';
import './Header.css';

const Header = ({ lowStockAlert }) => {
  return (
    <header className="header">
      <h1>Wings Cafe - Inventory System</h1>
      
      {lowStockAlert && (
        <div className="alert alert-warning">
           {lowStockAlert}
        </div>
      )}
    </header>
  );
};

export default Header;
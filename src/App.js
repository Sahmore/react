// src/App.js
import React, { useState, useEffect } from 'react';
import Header from './components/Header/Header';
import Dashboard from './components/Dashboard/Dashboard';
import Customers from './components/Customers/Customers';
import Inventory from './components/Inventory/Inventory';
import Stock from './components/Stock/Stock';
import Sales from './components/Sales/Sales';
import Reports from './components/Reports/Reports';
import './App.css';


function App() {
  
  const [customers, setCustomers] = useState(() => {
    const savedCustomers = localStorage.getItem('wingsCafeCustomers');
    return savedCustomers ? JSON.parse(savedCustomers) : [];
  });

  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem('wingsCafeProducts');
    return savedProducts ? JSON.parse(savedProducts) : [];
  });

  const [sales, setSales] = useState(() => {
    const savedSales = localStorage.getItem('wingsCafeSales');
    return savedSales ? JSON.parse(savedSales) : [];
  });

  const [lowStockAlert, setLowStockAlert] = useState('');
  const [activeModule, setActiveModule] = useState('Dashboard'); 

  const lowStockThreshold = 10;

 
  useEffect(() => {
    localStorage.setItem('wingsCafeCustomers', JSON.stringify(customers));
    localStorage.setItem('wingsCafeProducts', JSON.stringify(products));
    localStorage.setItem('wingsCafeSales', JSON.stringify(sales));
  }, [customers, products, sales]);

  useEffect(() => {
    const lowStockProducts = products.filter(product => product.stockQuantity <= lowStockThreshold);
    if (lowStockProducts.length > 0) {
      const alertMessage = `Low Stock Alert: ${lowStockProducts.map(p => p.name).join(', ')}`;
      setLowStockAlert(alertMessage);
    } else {
      setLowStockAlert('');
    }
  }, [products, lowStockThreshold]);

  
  const navigateTo = (moduleName) => {
    setActiveModule(moduleName);
  };

  
  const addCustomer = (customer) => {
    const newCustomer = { ...customer, id: Date.now() };
    setCustomers([...customers, newCustomer]);
  };

  const deleteCustomer = (id) => {
    setCustomers(customers.filter(customer => customer.id !== id));
  };

  const editCustomer = (updatedCustomer) => {
    setCustomers(customers.map(customer =>
      customer.id === updatedCustomer.id ? updatedCustomer : customer
    ));
  };

  
  function addProduct (product) {
    const newProduct = { ...product, id: Date.now() };
    setProducts([...products, newProduct]);
  };

  function deleteProduct  (id)  {
    setProducts(products.filter(product => product.id !== id));
  };

  function editProduct (updatedProduct) {
    setProducts(products.map(product =>
      product.id === updatedProduct.id ? updatedProduct : product
    ));
  };

  
  function updateStock  (productId, quantityChange) {
    setProducts(products.map(product =>
      product.id === productId
        ? { ...product, stockQuantity: product.stockQuantity + quantityChange }
        : product
    ));
  };

  
  function recordSale (sale)  {
    const newSale = {
      ...sale,
      id: Date.now(),
      date: new Date().toLocaleDateString()
    };
    setSales([...sales, newSale]);
    updateStock(sale.productId, -sale.quantity);
  };

  
  const renderActiveModule = () => {
    switch (activeModule) {
      case 'Dashboard':
        return <Dashboard products={products} customers={customers} sales={sales} />;
      case 'Customers':
        return <Customers
          customers={customers}
          onAddCustomer={addCustomer}
          onDeleteCustomer={deleteCustomer}
          onEditCustomer={editCustomer}
        />;
      case 'Inventory':
        return <Inventory
          products={products}
          onAddProduct={addProduct}
          onDeleteProduct={deleteProduct}
          onEditProduct={editProduct}
          onUpdateStock={updateStock}
        />;
      case 'Stock':
        return <Stock products={products} onUpdateStock={updateStock} />;
      case 'Sales':
        return <Sales
          products={products}
          customers={customers}
          onRecordSale={recordSale}
        />;
      case 'Reports':
        return <Reports products={products} sales={sales} />;
      default:
        return <Dashboard products={products} customers={customers} sales={sales} />;
    }
  };

  return (
    <div className="App">
      <Header lowStockAlert={lowStockAlert} />
      <div className="app-body">
        {/* Sidebar Navigation */}
        <nav className="sidebar">
          <h2>Wings Cafe</h2>
          <ul>
            {['Dashboard', 'Customers', 'Inventory', 'Stock', 'Sales', 'Reports'].map((item) => (
              <li
                key={item}
                className={activeModule === item ? 'active' : ''}
                onClick={() => navigateTo(item)}
              >
                {item}
              </li>
            ))}
          </ul>
        </nav>

        
        <main className="main-content">
          {renderActiveModule()}
        </main>
      </div>
    </div>
  );
}

export default App;
import React, { useState } from 'react';
import './Customers.css';

const Customers = ({ customers, onAddCustomer, onDeleteCustomer, onEditCustomer }) => {
  const [newCustomer, setNewCustomer] = useState({ name: '', email: '', phone: '' });
  const [editingCustomer, setEditingCustomer] = useState(null);

  const handleAddSubmit = (e) => {
    e.preventDefault();
    onAddCustomer(newCustomer);
    setNewCustomer({ name: '', email: '', phone: '' }); 
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    onEditCustomer(editingCustomer);
    setEditingCustomer(null);
  };

  return (
    <section className="customers">
      <h2>Customer Management</h2>

      {/* Form to Add New Customer */}
      <form onSubmit={handleAddSubmit} className="customer-form">
        <h3>Add New Customer</h3>
        <input
          type="text"
          placeholder="Full Name"
          value={newCustomer.name}
          onChange={(e) => setNewCustomer({...newCustomer, name: e.target.value})}
          required
        />
        <input
          type="email"
          placeholder="Email Address"
          value={newCustomer.email}
          onChange={(e) => setNewCustomer({...newCustomer, email: e.target.value})}
          required
        />
        <input
          type="tel"
          placeholder="Phone Number"
          value={newCustomer.phone}
          onChange={(e) => setNewCustomer({...newCustomer, phone: e.target.value})}
        />
        <button type="submit">Add Customer</button>
      </form>

      {/* Customer List */}
      <div className="customer-list">
        <h3>Customer List</h3>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map(customer => (
              <tr key={customer.id}>
                {editingCustomer && editingCustomer.id === customer.id ? (
                  
                  <>
                    <td>
                      <input
                        type="text"
                        value={editingCustomer.name}
                        onChange={(e) => setEditingCustomer({...editingCustomer, name: e.target.value})}
                      />
                    </td>
                    <td>
                      <input
                        type="email"
                        value={editingCustomer.email}
                        onChange={(e) => setEditingCustomer({...editingCustomer, email: e.target.value})}
                      />
                    </td>
                    <td>
                      <input
                        type="tel"
                        value={editingCustomer.phone}
                        onChange={(e) => setEditingCustomer({...editingCustomer, phone: e.target.value})}
                      />
                    </td>
                    <td>
                      <button onClick={handleEditSubmit}>Save</button>
                      <button onClick={() => setEditingCustomer(null)}>Cancel</button>
                    </td>
                  </>
                ) : (
                  <>
                    <td>{customer.name}</td>
                    <td>{customer.email}</td>
                    <td>{customer.phone}</td>
                    <td>
                      <button onClick={() => setEditingCustomer({...customer})}>Edit</button>
                      <button onClick={() => onDeleteCustomer(customer.id)}>Delete</button>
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

export default Customers;
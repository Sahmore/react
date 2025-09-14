// src/inventory-module/ProductList.js
import React, { useEffect, useState } from "react";
import axios from "axios";

function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/products");
        setProducts(res.data);
      } catch (err) {
        console.error(err);
        alert("Error loading products");
      }
    };
    fetchProducts();
  }, []);

  return (
    <div>
      <h3>Product List</h3>
      <ul>
        {products.map(p => (
          <li key={p.id}>{p.name} - Stock: {p.quantity}</li>
        ))}
      </ul>
    </div>
  );
}

export default ProductList;

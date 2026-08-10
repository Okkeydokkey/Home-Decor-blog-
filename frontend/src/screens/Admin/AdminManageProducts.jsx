import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getProducts, deleteProduct } from "../../services/productService";

function formatPrice(price) {
  return `Rs. ${price.toLocaleString()}`;
}

function AdminManageProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    loadProducts();
  }, []);

  function loadProducts() {
    setLoading(true);
    getProducts()
      .then((data) => setProducts(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  async function handleDelete(id, name) {
    if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;

    setDeletingId(id);
    try {
      await deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      setError(err.message);
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div>
      <style>{`
        .admin-content h1{ font-family:'Fraunces', serif; color:#241C15; margin-bottom:0.4rem; }
        .admin-content p.sub{ color:#6b5f4f; margin-bottom:2rem; font-family:'Work Sans', sans-serif; }
.manage-table, .orders-table{
  width:100%;
  border-collapse:collapse;
  background:#fff;
  border-radius:4px;
  overflow:hidden;
  box-shadow: 0 16px 40px -20px rgba(36,28,21,0.18);
}
.manage-table thead, .orders-table thead{
  background:#FAF6EF;
}
.manage-table th, .orders-table th{
  text-align:left;
  font-family:'DM Mono', monospace;
  font-size:0.7rem;
  letter-spacing:0.1em;
  text-transform:uppercase;
  color:#8C6B3A;
  padding:1.1rem 1.2rem;
  border-bottom:2px solid #C9A15C;
}
.manage-table td, .orders-table td{
  padding:1rem 1.2rem;
  font-family:'Work Sans', sans-serif;
  font-size:0.88rem;
  color:#241C15;
  border-bottom:1px solid rgba(36,28,21,0.06);
}
.manage-table tbody tr:hover, .orders-table tbody tr:hover{
  background:#FBF7EF;
}
.thumb{
  width:52px; height:52px; object-fit:cover; border-radius:4px;
  box-shadow: 0 6px 14px -6px rgba(36,28,21,0.25);
}
.edit-link, .delete-link{
  font-family:'Work Sans', sans-serif;
  font-size:0.78rem;
  font-weight:600;
  letter-spacing:0.02em;
  padding:.35rem .8rem;
  border-radius:20px;
  border:1px solid currentColor;
  margin-right:.6rem;
  text-decoration:none !important;
  transition: all 0.2s ease;
}
.edit-link{ color:#8C6B3A; }
.edit-link:hover{ background:#8C6B3A; color:#fff; }
.delete-link{ color:#B3261E; background:none; }
.delete-link:hover{ background:#B3261E; color:#fff; }
        .thumb{ width:50px; height:50px; object-fit:cover; border-radius:4px; }
        .stock-low{ color:#B3261E; font-weight:600; }
        .action-link{
          font-size:0.82rem;
          font-weight:600;
          text-decoration:none;
          margin-right:1rem;
          cursor:pointer;
          border:none;
          background:none;
          padding:0;
        }
        .edit-link{ color:#A9752E; }
        .edit-link:hover{ text-decoration:underline; }
        .delete-link{ color:#B3261E; }
        .delete-link:hover{ text-decoration:underline; }
        .delete-link:disabled{ opacity:0.5; cursor:not-allowed; }

        .loading-state, .empty-state{
          font-family:'Work Sans', sans-serif;
          color:#6b5f4f;
          padding:2rem 0;
        }
        .form-error{ color:#B3261E; font-size:0.85rem; margin-bottom:1rem; font-family:'Work Sans', sans-serif; }
      `}</style>

      <h1>Manage Products</h1>
      <p className="sub">Edit stock, price, or remove products.</p>

      {error && <p className="form-error">{error}</p>}

      {loading ? (
        <p className="loading-state">Loading products…</p>
      ) : products.length === 0 ? (
        <p className="empty-state">No products yet.</p>
      ) : (
        <table className="manage-table">
          <thead>
            <tr>
              <th></th>
              <th>Name</th>
              <th>Room</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td><img src={product.image} alt={product.name} className="thumb" /></td>
                <td>{product.name}</td>
                <td>{product.room}</td>
                <td>{formatPrice(product.price)}</td>
                <td className={product.stock <= 3 ? "stock-low" : ""}>{product.stock}</td>
                <td>
                  <Link to={`/admin/edit-product/${product.id}`} className="action-link edit-link">
                    Edit
                  </Link>
                  <button
                    className="action-link delete-link"
                    disabled={deletingId === product.id}
                    onClick={() => handleDelete(product.id, product.name)}
                  >
                    {deletingId === product.id ? "Deleting..." : "Delete"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AdminManageProducts;

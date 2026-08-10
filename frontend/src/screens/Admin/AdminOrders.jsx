import React, { useEffect, useState } from "react";

import { getAllOrders, updateOrderStatus } from "../../services/orderService";

const statusOptions = ["pending", "paid", "shipped", "delivered", "cancelled"];

function formatPrice(price) {
  return `Rs. ${price.toLocaleString()}`;
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [expandedId, setExpandedId] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    loadOrders();
  }, []);

  function loadOrders() {
    setLoading(true);
    getAllOrders()
      .then((data) => setOrders(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  async function handleStatusChange(orderId, newStatus) {
    setUpdatingId(orderId);
    try {
      const updated = await updateOrderStatus(orderId, newStatus);
      setOrders((prev) => prev.map((o) => (o._id === orderId ? updated : o)));
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <div>
      <style>{`
        .admin-content h1{ font-family:'Fraunces', serif; color:#241C15; margin-bottom:0.4rem; }
        .admin-content p.sub{ color:#6b5f4f; margin-bottom:2rem; font-family:'Work Sans', sans-serif; }

        .orders-table{
          width:100%;
          border-collapse:collapse;
          background:#fff;
          border-radius:8px;
          overflow:hidden;
        }
        .orders-table th{
          text-align:left;
          font-family:'DM Mono', monospace;
          font-size:0.72rem;
          letter-spacing:0.08em;
          text-transform:uppercase;
          color:#6b5f4f;
          padding:0.9rem 1rem;
          border-bottom:1px solid rgba(36,28,21,0.1);
        }
        .orders-table td{
          padding:0.9rem 1rem;
          font-family:'Work Sans', sans-serif;
          font-size:0.88rem;
          color:#241C15;
          border-bottom:1px solid rgba(36,28,21,0.08);
          vertical-align:top;
        }
        .order-row{ cursor:pointer; }
        .order-row:hover{ background:#FAF6EF; }

        .status-select{
          font-family:'Work Sans', sans-serif;
          font-size:0.8rem;
          padding:.3rem .5rem;
          border-radius:4px;
          border:1px solid rgba(36,28,21,0.15);
        }
        .status-badge{
          display:inline-block;
          padding:.2rem .6rem;
          border-radius:999px;
          font-size:0.75rem;
          font-weight:600;
          text-transform:capitalize;
        }
        .status-pending{ background:#FBEFD8; color:#A9752E; }
        .status-paid{ background:#E4F1E5; color:#2F6B3A; }
        .status-shipped{ background:#E3ECFB; color:#2F4F8B; }
        .status-delivered{ background:#E4F1E5; color:#2F6B3A; }
        .status-cancelled{ background:#FBEAEA; color:#B3261E; }

        .order-details{
          background:#FAF6EF;
        }
        .order-details td{
          padding:1rem 1.5rem;
        }
        .item-line{
          display:flex;
          justify-content:space-between;
          font-size:0.85rem;
          margin-bottom:.3rem;
          max-width:400px;
        }

        .loading-state, .empty-state{
          font-family:'Work Sans', sans-serif;
          color:#6b5f4f;
          padding:2rem 0;
        }
        .form-error{ color:#B3261E; font-size:0.85rem; margin-bottom:1rem; font-family:'Work Sans', sans-serif; }
      `}</style>

      <h1>Orders</h1>
      <p className="sub">Orders placed by customers through the shop.</p>

      {error && <p className="form-error">{error}</p>}

      {loading ? (
        <p className="loading-state">Loading orders…</p>
      ) : orders.length === 0 ? (
        <p className="empty-state">No orders yet.</p>
      ) : (
        <table className="orders-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Date</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <React.Fragment key={order._id}>
                <tr
                  className="order-row"
                  onClick={() => setExpandedId(expandedId === order._id ? null : order._id)}
                >
                  <td>
                    <strong>{order.customerName}</strong><br />
                    <span style={{ color: "#6b5f4f", fontSize: "0.8rem" }}>{order.customerEmail}</span>
                  </td>
                  <td>{formatDate(order.createdAt)}</td>
                  <td>{order.items.length} item{order.items.length > 1 ? "s" : ""}</td>
                  <td>{formatPrice(order.totalAmount)}</td>
                  <td onClick={(e) => e.stopPropagation()}>
                    <select
                      className="status-select"
                      value={order.status}
                      disabled={updatingId === order._id}
                      onChange={(e) => handleStatusChange(order._id, e.target.value)}
                    >
                      {statusOptions.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                </tr>

                {expandedId === order._id && (
                  <tr className="order-details">
                    <td colSpan={5}>
                      <p style={{ marginBottom: "0.6rem" }}>
                        <strong>Phone:</strong> {order.customerPhone}<br />
                        <strong>Address:</strong> {order.shippingAddress}
                      </p>
                      {order.items.map((item, i) => (
                        <div className="item-line" key={i}>
                          <span>{item.name} × {item.quantity}</span>
                          <span>{formatPrice(item.price * item.quantity)}</span>
                        </div>
                      ))}
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AdminOrders;

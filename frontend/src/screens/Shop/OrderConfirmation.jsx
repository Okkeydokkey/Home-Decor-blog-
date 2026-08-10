import React from "react";
import { Link, useLocation, Navigate } from "react-router-dom";

function formatPrice(price) {
  return `Rs. ${price.toLocaleString()}`;
}

function OrderConfirmation() {
  const location = useLocation();
  const order = location.state?.order;

  if (!order) {
    return <Navigate to="/shop" replace />;
  }

  return (
    <div className="confirmation-page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,500&family=DM+Mono:wght@400;500&family=Work+Sans:wght@300;400;500;600&display=swap');

        :root{
          --cream:#F8F1E7;
          --ink:#241C15;
          --gold:#A9752E;
          --wine:#6B2737;
          --line: rgba(36,28,21,0.12);
        }

        .confirmation-page{ background:var(--cream); min-height:100vh; }
        .confirmation-box{
          max-width:560px;
          margin:0 auto;
          text-align:center;
          padding:5rem 1rem;
        }
        .check-icon{
          width:56px;
          height:56px;
          border-radius:50%;
          background:var(--gold);
          color:#fff;
          display:flex;
          align-items:center;
          justify-content:center;
          font-size:1.8rem;
          margin:0 auto 1.5rem;
        }
        .confirmation-page h1{
          font-family:'Fraunces', serif;
          color:var(--ink);
          margin-bottom:.8rem;
        }
        .confirmation-page p{
          font-family:'Work Sans', sans-serif;
          color:#4a3c30;
          margin-bottom:.4rem;
        }
        .order-id{
          font-family:'DM Mono', monospace;
          font-size:0.85rem;
          color:var(--wine);
          margin:1.2rem 0 2rem;
        }
        .back-shop-link{
          display:inline-block;
          margin-top:1rem;
          color:var(--wine);
          font-weight:600;
          border-bottom:1px solid var(--wine);
          text-decoration:none;
        }
        .back-shop-link:hover{ color:var(--gold); border-color:var(--gold); }
      `}</style>

      <div className="confirmation-box">
        <div className="check-icon">✓</div>
        <h1>Order Placed!</h1>
        <p>Thank you, {order.customerName}. We've received your order.</p>
        <p>A confirmation has been noted for {order.customerEmail}.</p>
        <p className="order-id">Order ID: {order._id}</p>
        <p><strong>Total: {formatPrice(order.totalAmount)}</strong></p>

        <Link to="/shop" className="back-shop-link">← Continue Shopping</Link>
      </div>
    </div>
  );
}

export default OrderConfirmation;

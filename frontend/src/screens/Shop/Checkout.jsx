import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useCart } from "../../context/CartContext";
import { createOrder } from "../../services/orderService";

function formatPrice(price) {
  return `Rs. ${price.toLocaleString()}`;
}

function Checkout() {
  const navigate = useNavigate();
  const { cartItems, cartTotal, clearCart } = useCart();

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (cartItems.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    setPlacing(true);

    try {
      const items = cartItems.map((item) => ({
        productId: item.id,
        quantity: item.quantity,
      }));

      const order = await createOrder({
        customerName,
        customerEmail,
        customerPhone,
        shippingAddress,
        items,
      });

      clearCart();
      navigate("/order-confirmation", { state: { order } });
    } catch (err) {
      setError(err.message);
    } finally {
      setPlacing(false);
    }
  }

  return (
    <div className="checkout-page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,500&family=DM+Mono:wght@400;500&family=Work+Sans:wght@300;400;500;600&display=swap');

        :root{
          --cream:#F8F1E7;
          --cream-2:#EFE3D0;
          --ink:#241C15;
          --gold:#A9752E;
          --wine:#6B2737;
          --line: rgba(36,28,21,0.12);
        }

        .checkout-page{ background:var(--cream); min-height:100vh; }
        .checkout-page h1{
          font-family:'Fraunces', serif;
          color:var(--ink);
          margin-bottom:2rem;
        }

        .checkout-form label{
          font-family:'Work Sans', sans-serif;
          font-size:0.85rem;
          font-weight:600;
          color:var(--ink);
          display:block;
          margin-bottom:.4rem;
        }
        .checkout-form .field{ margin-bottom:1.2rem; }
        .checkout-form input,
        .checkout-form textarea{
          width:100%;
          padding:.65rem .8rem;
          border:1px solid var(--line);
          border-radius:6px;
          font-family:'Work Sans', sans-serif;
          font-size:0.9rem;
        }
        .checkout-form textarea{ min-height:90px; resize:vertical; }

        .place-order-btn{
          width:100%;
          background:var(--wine);
          color:#fff;
          border:none;
          padding:.85rem;
          border-radius:6px;
          font-weight:600;
          cursor:pointer;
          font-family:'Work Sans', sans-serif;
        }
        .place-order-btn:hover{ background:var(--gold); }
        .place-order-btn:disabled{ opacity:0.6; cursor:not-allowed; }

        .form-error{
          background:#FBEAEA;
          color:#B3261E;
          padding:.6rem .8rem;
          border-radius:6px;
          font-size:0.85rem;
          margin-bottom:1.2rem;
          font-family:'Work Sans', sans-serif;
        }

        .order-summary{
          background:var(--cream-2);
          border-radius:8px;
          padding:1.6rem;
        }
        .order-summary h3{
          font-family:'Fraunces', serif;
          margin-bottom:1.2rem;
        }
        .summary-row{
          display:flex;
          justify-content:space-between;
          font-family:'Work Sans', sans-serif;
          font-size:0.9rem;
          margin-bottom:.6rem;
          color:#3a2e24;
        }
        .summary-total{
          display:flex;
          justify-content:space-between;
          font-family:'Work Sans', sans-serif;
          font-weight:700;
          font-size:1.05rem;
          margin-top:1rem;
          padding-top:1rem;
          border-top:1px solid var(--line);
        }

        .empty-cart{
          text-align:center;
          padding:4rem 0;
          font-family:'Work Sans', sans-serif;
          color:#6b5f4f;
        }
      `}</style>

      <div className="container py-5">
        <h1>Checkout</h1>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <p>Your cart is empty.</p>
            <Link to="/shop">Browse the Shop →</Link>
          </div>
        ) : (
          <div className="row g-5">
            <div className="col-lg-7">
              {error && <p className="form-error">{error}</p>}

              <form className="checkout-form" onSubmit={handleSubmit}>
                <div className="field">
                  <label>Full Name</label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    required
                  />
                </div>
                <div className="field">
                  <label>Email</label>
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="field">
                  <label>Phone</label>
                  <input
                    type="text"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    required
                  />
                </div>
                <div className="field">
                  <label>Shipping Address</label>
                  <textarea
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="place-order-btn" disabled={placing}>
                  {placing ? "Placing Order..." : `Place Order — ${formatPrice(cartTotal)}`}
                </button>
              </form>
            </div>

            <div className="col-lg-5">
              <div className="order-summary">
                <h3>Order Summary</h3>
                {cartItems.map((item) => (
                  <div className="summary-row" key={item.id}>
                    <span>{item.name} × {item.quantity}</span>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
                <div className="summary-total">
                  <span>Total</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Checkout;

import React from "react";
import { Link, useNavigate } from "react-router-dom";

import { useCart } from "../../context/CartContext";

function formatPrice(price) {
  return `Rs. ${price.toLocaleString()}`;
}

function Cart() {
  const navigate = useNavigate();
  const { cartItems, updateQuantity, removeFromCart, cartTotal, clearCart } = useCart();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,500;0,9..144,600;1,9..144,500&family=DM+Mono:wght@400;500&family=Work+Sans:wght@300;400;500;600&display=swap');

        :root{
          --cream:#F8F1E7;
          --cream-2:#EFE3D0;
          --ink:#241C15;
          --gold:#A9752E;
          --wine:#6B2737;
          --line: rgba(36,28,21,0.12);
        }

        .cart-page{ background:var(--cream); min-height:100vh; }

        .cart-page h1{
          font-family:'Fraunces', serif;
          color:var(--ink);
          margin-bottom:2rem;
        }

        .cart-item{
          display:flex;
          gap:1.2rem;
          align-items:center;
          padding:1.2rem 0;
          border-bottom:1px solid var(--line);
        }
        .cart-item img{
          width:90px;
          height:90px;
          object-fit:cover;
          border-radius:6px;
        }
        .cart-item-name{
          font-family:'Fraunces', serif;
          font-size:1.05rem;
          color:var(--ink);
          margin-bottom:.3rem;
        }
        .cart-item-price{
          font-family:'DM Mono', monospace;
          font-size:0.85rem;
          color:var(--gold);
        }
        .cart-qty-control{
          display:flex;
          align-items:center;
          border:1px solid var(--line);
          border-radius:4px;
          overflow:hidden;
        }
        .cart-qty-control button{
          background:var(--cream-2);
          border:none;
          width:30px;
          height:30px;
          cursor:pointer;
        }
        .cart-qty-control span{
          width:32px;
          text-align:center;
          font-family:'Work Sans', sans-serif;
          font-weight:600;
          font-size:0.9rem;
        }
        .remove-link{
          font-family:'Work Sans', sans-serif;
          font-size:0.82rem;
          color:var(--wine);
          background:none;
          border:none;
          text-decoration:underline;
          cursor:pointer;
          padding:0;
        }

        .cart-summary{
          background:var(--cream-2);
          border-radius:8px;
          padding:1.6rem;
        }
        .cart-summary h3{
          font-family:'Fraunces', serif;
          margin-bottom:1rem;
        }
        .cart-total-row{
          display:flex;
          justify-content:space-between;
          font-family:'Work Sans', sans-serif;
          font-weight:600;
          font-size:1.05rem;
          margin-bottom:1.4rem;
        }
        .checkout-btn{
          width:100%;
          font-family:'Work Sans', sans-serif;
          font-weight:600;
          padding:.8rem;
          border-radius:4px;
          border:1px solid var(--wine);
          background:var(--wine);
          color:var(--cream);
          cursor:pointer;
          transition:all .2s ease;
        }
        .checkout-btn:hover{ background:transparent; color:var(--wine); }

        .empty-cart{
          text-align:center;
          padding:4rem 0;
          font-family:'Work Sans', sans-serif;
          color:#6b5f4f;
        }
      `}</style>

      <div className="cart-page">
        <div className="container py-5">
          <h1>Your Cart</h1>

          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <p>Your cart is empty.</p>
              <Link to="/shop" className="back-link">Browse the Shop →</Link>
            </div>
          ) : (
            <div className="row g-5">
              <div className="col-lg-8">
                {cartItems.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <img src={item.image} alt={item.name} />
                    <div className="flex-grow-1">
                      <p className="cart-item-name mb-1">{item.name}</p>
                      <p className="cart-item-price mb-0">{formatPrice(item.price)}</p>
                    </div>
                    <div className="cart-qty-control">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                    </div>
                    <button className="remove-link" onClick={() => removeFromCart(item.id)}>
                      Remove
                    </button>
                  </div>
                ))}
                <button className="remove-link mt-3" onClick={clearCart}>
                  Clear Cart
                </button>
              </div>

              <div className="col-lg-4">
                <div className="cart-summary">
                  <h3>Order Summary</h3>
                  <div className="cart-total-row">
                    <span>Total</span>
                    <span>{formatPrice(cartTotal)}</span>
                  </div>
                  <button
                    className="checkout-btn"
                    onClick={() => navigate("/checkout")}
                  >
                    Checkout
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Cart;

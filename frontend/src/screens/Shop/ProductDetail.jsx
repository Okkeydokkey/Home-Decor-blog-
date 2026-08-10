import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { getProductById } from "../../services/productService";
import { useCart } from "../../context/CartContext";

function formatPrice(price) {
  return `Rs. ${price.toLocaleString()}`;
}

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setAdded(false);
    setQuantity(1);
    getProductById(id).then((data) => {
      if (isMounted) {
        setProduct(data);
        setLoading(false);
      }
    });
    return () => {
      isMounted = false;
    };
  }, [id]);

  function handleAddToCart() {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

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

        .product-page{ background:var(--cream); min-height:100vh; }

        .breadcrumb-row{
          font-family:'DM Mono', monospace;
          font-size:0.78rem;
          letter-spacing:0.05em;
          color:#7a6a5c;
        }
        .breadcrumb-row a{ color:var(--wine); text-decoration:underline; }

        .product-img{
          width:100%;
          max-height:520px;
          object-fit:cover;
          border-radius:10px;
        }

        .product-page h1{
          font-family:'Fraunces', serif;
          color:var(--ink);
          font-size:2rem;
          line-height:1.25;
          margin:1.5rem 0 0.6rem;
        }
        .product-price{
          font-family:'DM Mono', monospace;
          font-size:1.3rem;
          color:var(--gold);
          font-weight:600;
          margin-bottom:1.2rem;
        }
        .product-desc{
          font-family:'Work Sans', sans-serif;
          font-size:1rem;
          line-height:1.75;
          color:#3a2e24;
          margin-bottom:1.6rem;
        }
        .stock-note{
          font-family:'Work Sans', sans-serif;
          font-size:0.85rem;
          color:#6b5f4f;
          margin-bottom:1.4rem;
        }

        .qty-row{
          display:flex;
          align-items:center;
          gap:1rem;
          margin-bottom:1.4rem;
        }
        .qty-control{
          display:flex;
          align-items:center;
          border:1px solid var(--line);
          border-radius:4px;
          overflow:hidden;
        }
        .qty-control button{
          background:var(--cream-2);
          border:none;
          width:36px;
          height:36px;
          font-size:1.1rem;
          cursor:pointer;
          color:var(--ink);
        }
        .qty-control span{
          width:40px;
          text-align:center;
          font-family:'Work Sans', sans-serif;
          font-weight:600;
        }

        .add-to-cart-btn{
          font-family:'Work Sans', sans-serif;
          font-size:0.95rem;
          font-weight:600;
          padding:.75rem 1.8rem;
          border-radius:4px;
          border:1px solid var(--wine);
          background:var(--wine);
          color:var(--cream);
          cursor:pointer;
          transition:all .2s ease;
        }
        .add-to-cart-btn:hover{ background:transparent; color:var(--wine); }
        .add-to-cart-btn.added{
          background:var(--gold);
          border-color:var(--gold);
        }

        .back-link{
          display:inline-block;
          margin-top:2rem;
          color:var(--wine);
          font-weight:600;
          border-bottom:1px solid var(--wine);
          text-decoration:none;
        }
        .back-link:hover{ color:var(--gold); border-color:var(--gold); }

        .not-found{
          text-align:center;
          padding:4rem 0;
          font-family:'Work Sans', sans-serif;
        }
      `}</style>

      <div className="product-page">
        <div className="container py-5">
          {loading ? (
            <p className="not-found">Loading…</p>
          ) : !product ? (
            <div className="not-found">
              <h2>Product not found</h2>
              <Link to="/shop">← Back to Shop</Link>
            </div>
          ) : (
            <div className="row g-5">
              <div className="col-lg-6">
                <img src={product.image} alt={product.name} className="product-img" />
              </div>
              <div className="col-lg-6">
                <p className="breadcrumb-row mb-2">
                  <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / {product.name}
                </p>
                <h1>{product.name}</h1>
                <p className="product-price">{formatPrice(product.price)}</p>
                <p className="product-desc">{product.description}</p>
                <p className="stock-note">
                  {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                </p>

                <div className="qty-row">
                  <div className="qty-control">
                    <button onClick={() => setQuantity((q) => Math.max(1, q - 1))}>−</button>
                    <span>{quantity}</span>
                    <button onClick={() => setQuantity((q) => q + 1)}>+</button>
                  </div>
                </div>

                <button
                  className={`add-to-cart-btn ${added ? "added" : ""}`}
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                >
                  {added ? "Added to Cart ✓" : "Add to Cart"}
                </button>

                <br />
                <Link to="/shop" className="back-link">← Back to Shop</Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default ProductDetail;

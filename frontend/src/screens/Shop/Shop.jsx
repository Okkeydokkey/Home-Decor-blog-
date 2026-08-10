import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import { getProducts } from "../../services/productService";
import { useCart } from "../../context/CartContext";

const roomFilters = [
  { label: "All", value: "all" },
  { label: "Living Room", value: "living-room" },
  { label: "Bedroom", value: "bedroom" },
  { label: "Kitchen", value: "kitchen" },
  { label: "Dining Room", value: "dining-room" },
  { label: "Balcony", value: "balcony" },
  { label: "Lawn", value: "lawn" },
  { label: "Terrace", value: "terrace" },
];

function formatPrice(price) {
  return `Rs. ${price.toLocaleString()}`;
}

function Shop() {
  const [searchParams] = useSearchParams();
  const initial = searchParams.get("room") || "all";
  const [activeFilter, setActiveFilter] = useState(initial);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const [addedId, setAddedId] = useState(null);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    getProducts().then((data) => {
      if (isMounted) {
        setProducts(data);
        setLoading(false);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const filteredProducts =
    activeFilter === "all"
      ? products
      : products.filter((p) => p.room === activeFilter);

  function handleAddToCart(product) {
    addToCart(product, 1);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1400);
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,500;0,9..144,600;1,9..144,500&family=Alex+Brush&family=DM+Mono:wght@400;500&family=Work+Sans:wght@300;400;500;600&display=swap');

        :root{
          --cream:#F8F1E7;
          --cream-2:#EFE3D0;
          --ink:#241C15;
          --gold:#A9752E;
          --wine:#6B2737;
          --line: rgba(36,28,21,0.12);
        }

        .shop-page{ background:var(--cream); min-height:100vh; }

        .shop-page h1{
          font-family:'Fraunces', serif;
          color:var(--ink);
          letter-spacing:-0.01em;
        }
        .shop-eyebrow{
          font-family:'DM Mono', monospace;
          letter-spacing:0.18em;
          text-transform:uppercase;
          font-size:0.75rem;
          color:var(--wine);
          font-weight:500;
        }

        .shop-hero{
          padding:4.5rem 0 2rem;
          text-align:center;
        }
        .shop-hero .script-accent{
          display:block;
          font-family:'Alex Brush', cursive;
          font-size:1.9rem;
          color:var(--gold);
          margin-bottom:-0.6rem;
        }
        .lead-wrap{
          max-width:600px;
          margin:1.3rem auto 0;
        }
        .lead-wrap p.lead-text{
          color:#4a3c30;
          font-family:'Fraunces', serif;
          font-style:italic;
          font-weight:400;
          font-size:1.2rem;
          line-height:1.7;
          margin:0;
        }
        .lead-underline{
          width:64px;
          height:2px;
          background:var(--gold);
          margin:1.3rem auto 0;
          position:relative;
        }
        .lead-underline::before,
        .lead-underline::after{
          content:'';
          position:absolute;
          top:50%;
          width:5px;
          height:5px;
          border-radius:50%;
          background:var(--gold);
          transform:translateY(-50%);
        }
        .lead-underline::before{ left:-14px; }
        .lead-underline::after{ right:-14px; }

        .filter-row{
          display:flex;
          flex-wrap:wrap;
          justify-content:center;
          gap:.6rem;
          margin:2.4rem 0 3rem;
        }
        .filter-pill{
          font-family:'Work Sans', sans-serif;
          font-size:0.85rem;
          font-weight:500;
          padding:.5rem 1.15rem;
          border-radius:999px;
          border:1px solid var(--line);
          background:transparent;
          color:var(--ink);
          cursor:pointer;
          transition:all .2s ease;
        }
        .filter-pill:hover{ border-color:var(--gold); color:var(--gold); }
        .filter-pill.active{
          background:var(--wine);
          border-color:var(--wine);
          color:var(--cream);
        }

        .product-card{
          height:100%;
          display:flex;
          flex-direction:column;
        }
        .product-card .img-frame{
          overflow:hidden;
          border-radius:10px;
          margin-bottom:1rem;
          box-shadow:0 10px 26px rgba(36,28,21,0.10);
          transition:box-shadow .3s ease, transform .3s ease;
          display:block;
        }
        .product-card img{
          width:100%;
          height:280px;
          object-fit:cover;
          display:block;
          transition:transform .5s ease;
        }
        .product-card:hover .img-frame{
          box-shadow:0 16px 34px rgba(36,28,21,0.18);
          transform:translateY(-4px);
        }
        .product-card:hover img{ transform:scale(1.05); }
        .product-card h3{
          font-family:'Fraunces', serif;
          font-size:1.1rem;
          line-height:1.35;
          color:var(--ink);
          margin-bottom:.3rem;
        }
        .product-card .price{
          font-family:'DM Mono', monospace;
          font-size:0.9rem;
          color:var(--gold);
          font-weight:600;
          margin-bottom:.8rem;
        }
        .product-link{
          text-decoration:none;
          color:inherit;
        }
        .add-to-cart-btn{
          font-family:'Work Sans', sans-serif;
          font-size:0.85rem;
          font-weight:600;
          padding:.55rem 1rem;
          border-radius:4px;
          border:1px solid var(--wine);
          background:transparent;
          color:var(--wine);
          cursor:pointer;
          transition:all .2s ease;
          margin-top:auto;
        }
        .add-to-cart-btn:hover{ background:var(--wine); color:var(--cream); }
        .add-to-cart-btn.added{
          background:var(--gold);
          border-color:var(--gold);
          color:var(--cream);
        }

        .empty-state, .loading-state{
          text-align:center;
          padding:3rem 0;
          font-family:'Work Sans', sans-serif;
          color:#6b5f4f;
        }
      `}</style>

      <div className="shop-page">
        <section className="shop-hero">
          <div className="container">
            <p className="shop-eyebrow mb-2">The Shop</p>
            <h1 className="display-5 mb-0">
              <span className="script-accent">bring it home</span>
              Shop
            </h1>
            <div className="lead-wrap">
              <p className="lead-text">
                Pieces from our own rooms — the exact items, or their closest available match.
              </p>
              <div className="lead-underline"></div>
            </div>

            <div className="filter-row">
              {roomFilters.map((f) => (
                <button
                  key={f.value}
                  className={`filter-pill ${activeFilter === f.value ? "active" : ""}`}
                  onClick={() => setActiveFilter(f.value)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-5">
          <div className="container">
            {loading ? (
              <p className="loading-state">Loading products…</p>
            ) : filteredProducts.length === 0 ? (
              <p className="empty-state">No products in this space yet — check back soon.</p>
            ) : (
              <div className="row g-4 g-lg-5">
                {filteredProducts.map((product) => (
                  <div className="col-lg-3 col-md-6" key={product.id}>
                    <div className="product-card">
                      <Link to={`/shop/${product.id}`} className="product-link">
                        <div className="img-frame">
                          <img src={product.image} alt={product.name} />
                        </div>
                        <h3>{product.name}</h3>
                      </Link>
                      <p className="price">{formatPrice(product.price)}</p>
                      <button
                        className={`add-to-cart-btn ${addedId === product.id ? "added" : ""}`}
                        onClick={() => handleAddToCart(product)}
                      >
                        {addedId === product.id ? "Added ✓" : "Add to Cart"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </>
  );
}

export default Shop;

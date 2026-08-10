import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getAllBlogPosts } from "../../services/blogService";
import { getProducts } from "../../services/productService";
import { useAuth } from "../../context/AuthContext";

function AdminHome() {
  const { currentUser } = useAuth();
  const [blogCount, setBlogCount] = useState(0);
  const [productCount, setProductCount] = useState(0);

  useEffect(() => {
    getAllBlogPosts().then((posts) => setBlogCount(posts.length));
    getProducts().then((products) => setProductCount(products.length));
  }, []);

  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <div>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,500&family=Work+Sans:wght@400;500;600&family=DM+Mono:wght@400;500&display=swap');

        .overview-banner{
          background: linear-gradient(120deg, #1C1510 0%, #3a2a1e 55%, #6B2737 130%);
          border-radius: 8px;
          padding: 2.6rem 3rem;
          margin-bottom: 2.6rem;
          position: relative;
          overflow: hidden;
        }
        .overview-banner::before{
          content:"";
          position:absolute;
          top:-40%; right:-8%;
          width:280px; height:280px;
          border-radius:50%;
          background: radial-gradient(circle, rgba(201,161,92,0.18) 0%, transparent 70%);
        }
        .overview-banner .eyebrow{
          font-family:'DM Mono', monospace;
          font-size:0.7rem;
          letter-spacing:0.2em;
          text-transform:uppercase;
          color:#C9A15C;
          margin-bottom:.6rem;
          position:relative;
        }
        .overview-banner h1{
          font-family:'Fraunces', serif;
          color:#fff;
          font-size:2.3rem;
          margin-bottom:.4rem;
          position:relative;
        }
        .overview-banner p.sub{
          font-family:'Work Sans', sans-serif;
          color:rgba(255,255,255,0.65);
          font-size:0.95rem;
          margin:0;
          position:relative;
        }

        .stat-cards{ display:flex; gap:1.4rem; flex-wrap:wrap; margin-bottom:2.8rem; }
        .stat-card{
          background:#fff;
          border-radius:6px;
          padding:1.7rem 2rem;
          min-width:210px;
          flex:1;
          max-width:260px;
          box-shadow: 0 12px 30px -16px rgba(36,28,21,0.18);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
          display:flex;
          align-items:center;
          gap:1.2rem;
        }
        .stat-card:hover{
          transform: translateY(-4px);
          box-shadow: 0 18px 38px -14px rgba(36,28,21,0.26);
        }
        .stat-icon{
          width:52px; height:52px;
          border-radius:50%;
          display:flex; align-items:center; justify-content:center;
          flex-shrink:0;
        }
        .stat-icon.blog{ background: rgba(107,39,55,0.1); color:#6B2737; }
        .stat-icon.shop{ background: rgba(201,161,92,0.15); color:#A9752E; }
        .stat-card .num{
          font-family:'Fraunces', serif;
          font-size:2.1rem;
          color:#241C15;
          line-height:1;
          margin-bottom:.35rem;
        }
        .stat-card .label{
          font-family:'DM Mono', monospace;
          font-size:0.68rem;
          letter-spacing:0.1em;
          text-transform:uppercase;
          color:#a89986;
        }

        .section-title{
          font-family:'DM Mono', monospace;
          font-size:0.7rem;
          letter-spacing:0.16em;
          text-transform:uppercase;
          color:#8a7a68;
          margin-bottom:1.1rem;
        }

        .action-cards{ display:flex; gap:1.4rem; flex-wrap:wrap; }
        .action-card{
          display:flex;
          align-items:center;
          gap:1.1rem;
          background:#fff;
          border:1px solid rgba(36,28,21,0.08);
          border-radius:6px;
          padding:1.4rem 1.7rem;
          text-decoration:none;
          min-width:260px;
          flex:1;
          max-width:320px;
          transition: all 0.25s ease;
          position:relative;
          overflow:hidden;
        }
        .action-card::before{
          content:"";
          position:absolute;
          left:0; top:0; bottom:0;
          width:3px;
          background:#C9A15C;
          transform: scaleY(0);
          transition: transform 0.25s ease;
        }
        .action-card:hover{
          box-shadow: 0 16px 34px -16px rgba(36,28,21,0.22);
          transform: translateY(-3px);
        }
        .action-card:hover::before{ transform: scaleY(1); }
        .action-icon{
          width:44px; height:44px;
          border-radius:50%;
          background:#FAF6EF;
          display:flex; align-items:center; justify-content:center;
          color:#6B2737;
          flex-shrink:0;
        }
        .action-card .title{
          font-family:'Fraunces', serif;
          font-size:1.05rem;
          color:#241C15;
          margin-bottom:.2rem;
        }
        .action-card .desc{
          font-family:'Work Sans', sans-serif;
          font-size:0.8rem;
          color:#8a7a68;
        }
        .action-arrow{
          margin-left:auto;
          color:#C9A15C;
          opacity:0;
          transform: translateX(-4px);
          transition: all 0.25s ease;
        }
        .action-card:hover .action-arrow{
          opacity:1;
          transform: translateX(0);
        }
      `}</style>

      <div className="overview-banner">
        <p className="eyebrow">{today}</p>
        <h1>Welcome back{currentUser?.name ? `, ${currentUser.name}` : ""}</h1>
        <p className="sub">Here's a quick look at your site content.</p>
      </div>

      <div className="stat-cards">
        <div className="stat-card">
          <div className="stat-icon blog">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M4 4h16v16H4z" opacity="0" />
              <path d="M4 19.5V6a2 2 0 012-2h9l5 5v10.5a1.5 1.5 0 01-1.5 1.5h-13A1.5 1.5 0 014 19.5z" />
              <path d="M9 9h6M9 13h6M9 17h3" />
            </svg>
          </div>
          <div>
            <div className="num">{blogCount}</div>
            <div className="label">Blog Posts</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon shop">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M6 8h12l-1 12H7L6 8z" />
              <path d="M9 8V6a3 3 0 016 0v2" />
            </svg>
          </div>
          <div>
            <div className="num">{productCount}</div>
            <div className="label">Shop Products</div>
          </div>
        </div>
      </div>

      <p className="section-title">Quick Actions</p>
      <div className="action-cards">
        <Link to="/admin/add-blog" className="action-card">
          <div className="action-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </div>
          <div>
            <div className="title">Add New Blog</div>
            <div className="desc">Publish a new story</div>
          </div>
          <svg className="action-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>

        <Link to="/admin/add-product" className="action-card">
          <div className="action-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </div>
          <div>
            <div className="title">Add Product</div>
            <div className="desc">List a new item in the shop</div>
          </div>
          <svg className="action-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
      </div>
    </div>
  );
}

export default AdminHome;
import React from "react";
import "./admin-theme.css";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";


function AdminLayout() {
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();

  function handleLogout() {
    logout();
    navigate("/admin/login");
  }

  return (
    <>
    <style>{`
  @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,500&family=Work+Sans:wght@400;500;600&family=DM+Mono:wght@400;500&display=swap');

  :root{
    --admin-bg:#F8F1E7;
    --sidebar-bg:#1C1510;
    --sidebar-bg-2:#241C15;
    --sidebar-text:#EFE3D0;
    --gold:#C9A15C;
    --gold-dim:#8C6B3A;
    --wine:#6B2737;
    --line: rgba(255,255,255,0.07);
  }

  .admin-wrap{
    display:flex;
    min-height:100vh;
    background:var(--admin-bg);
    font-family:'Work Sans', sans-serif;
  }

  .admin-sidebar{
    width:252px;
    flex-shrink:0;
    background: linear-gradient(180deg, var(--sidebar-bg) 0%, var(--sidebar-bg-2) 100%);
    color:var(--sidebar-text);
    padding:2.4rem 1.4rem 1.6rem;
    position:sticky;
    top:0;
    overflow-y:auto; 
    height:100vh;
    display:flex;
    flex-direction:column;
    box-shadow: 4px 0 24px -8px rgba(0,0,0,0.35);
  }

  .admin-sidebar h2{
    font-family:'Fraunces', serif;
    font-size:1.4rem;
    color:#fff;
    margin-bottom:0.3rem;
    letter-spacing:0.01em;
  }
  .admin-sidebar .admin-tag{
    font-family:'DM Mono', monospace;
    font-size:0.64rem;
    letter-spacing:0.22em;
    text-transform:uppercase;
    color:var(--gold);
    margin-bottom:1.8rem;
    display:block;
  }
  .admin-sidebar .admin-tag::after{
    content:"";
    display:block;
    width:32px;
    height:1px;
    background:linear-gradient(90deg, var(--gold), transparent);
    margin-top:0.9rem;
  }

  .admin-nav-link{
    display:flex;
    align-items:center;
    padding:.75rem .9rem;
    color:rgba(239,227,208,0.75);
    text-decoration:none;
    font-size:0.87rem;
    letter-spacing:0.03em;
    margin-bottom:.2rem;
    border-left:2px solid transparent;
    transition: all 0.25s ease;
  }
  .admin-nav-link:hover{
    background:rgba(255,255,255,0.04);
    color:#fff;
    border-left-color: var(--gold-dim);
    padding-left:1.1rem;
  }
  .admin-nav-link.active{
    background: rgba(201,161,92,0.08);
    color:#fff;
    font-weight:600;
    border-left-color: var(--gold);
    padding-left:1.1rem;
  }
    .nav-section-label{
  font-family:'DM Mono', monospace;
  font-size:0.66rem;
  letter-spacing:0.16em;
  text-transform:uppercase;
  color: rgba(239,227,208,0.45);
  margin:1.6rem 0 .5rem .9rem;
}
.nav-link-nested{
  padding-left:1.6rem;
  font-size:0.84rem;
}
.nav-link-nested:hover,
.nav-link-nested.active{
  padding-left:1.8rem;
}

  .admin-sidebar hr{
    border:none;
    height:1px;
    background: linear-gradient(90deg, var(--line), transparent);
    margin:1.6rem 0;
  }

  .back-to-site{
    font-size:0.78rem;
    color:var(--gold-dim);
    text-decoration:none;
    background:none;
    border:none;
    cursor:pointer;
    padding:0;
    text-align:left;
    letter-spacing:0.02em;
    transition: color 0.2s ease;
  }
  .back-to-site:hover{ color:var(--gold); }

  .sidebar-footer{ margin-top:auto; padding-top:1.4rem; }

  .sidebar-user{
    display:flex;
    align-items:center;
    gap:.6rem;
    font-size:0.8rem;
    color:rgba(239,227,208,0.6);
    margin-bottom:1rem;
  }
  .sidebar-user .avatar{
    width:30px;
    height:30px;
    border-radius:50%;
    background: linear-gradient(135deg, var(--gold), var(--gold-dim));
    color:#1C1510;
    display:flex;
    align-items:center;
    justify-content:center;
    font-family:'Fraunces', serif;
    font-weight:600;
    font-size:0.9rem;
    flex-shrink:0;
  }
  .sidebar-user strong{ color:#fff; font-weight:600; }

  .logout-btn{
    background:transparent;
    border:1px solid rgba(255,255,255,0.15);
    color:var(--sidebar-text);
    padding:.55rem .9rem;
    border-radius:4px;
    font-size:0.82rem;
    letter-spacing:0.03em;
    cursor:pointer;
    width:100%;
    transition: all 0.25s ease;
  }
  .logout-btn:hover{
    background:var(--wine);
    border-color:var(--wine);
    color:#fff;
  }

  .admin-content{
    flex-grow:1;
    padding:3rem 3.5rem;
  }
`}</style>

      <div className="admin-wrap">
        <aside className="admin-sidebar">
          <h2>Faiza Admin</h2>
          <span className="admin-tag">Dashboard</span>

     
<NavLink
  to="/admin"
  end
  className={({ isActive }) => `admin-nav-link ${isActive ? "active" : ""}`}
>
  Overview
</NavLink>
<NavLink
  to="/admin/add-blog"
  className={({ isActive }) => `admin-nav-link ${isActive ? "active" : ""}`}
>
  Add New Blog
</NavLink>
<NavLink
  to="/admin/manage-blogs"
  className={({ isActive }) => `admin-nav-link ${isActive ? "active" : ""}`}
>
  Manage Blogs
</NavLink>
<NavLink
  to="/admin/add-product"
  className={({ isActive }) => `admin-nav-link ${isActive ? "active" : ""}`}
>
  Add Product
</NavLink>
<NavLink
  to="/admin/manage-products"
  className={({ isActive }) => `admin-nav-link ${isActive ? "active" : ""}`}
>
  Manage Products
</NavLink>
<NavLink
  to="/admin/orders"
  className={({ isActive }) => `admin-nav-link ${isActive ? "active" : ""}`}
>
  Orders
</NavLink>
<NavLink
  to="/admin/categories"
  className={({ isActive }) => `admin-nav-link ${isActive ? "active" : ""}`}
>
  Categories
</NavLink>

<p className="nav-section-label">Accounts</p>
<NavLink
  to="/admin/profile"
  className={({ isActive }) => `admin-nav-link nav-link-nested ${isActive ? "active" : ""}`}
>
  Profile Settings
</NavLink>
          <hr />
        <button
  className="back-to-site"
  onClick={() => {
    logout();
    navigate("/");
  }}
>
  ← Back to Site
</button>

        <div className="sidebar-footer">
  {currentUser && (
    <div className="sidebar-user">
      <div className="avatar">{currentUser.name?.charAt(0).toUpperCase()}</div>
      <span>Logged in as <strong>{currentUser.name}</strong></span>
    </div>
  )}
  <button className="back-to-site" style={{ marginBottom: '1rem', display: 'block' }} onClick={() => { logout(); navigate("/"); }}>
    ← Back to Site
  </button>
  <button className="logout-btn" onClick={handleLogout}>Log Out</button>
</div>
        </aside>

        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </>
  );
}

export default AdminLayout;

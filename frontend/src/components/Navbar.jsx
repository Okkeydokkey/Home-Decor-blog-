import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [showDotsMenu, setShowDotsMenu] = useState(false);

  return (
    <nav className="navbar navbar-expand-lg navbar-nestly sticky-top">
      <div className="container">

        {/* Brand Logo + hidden admin menu */}
        <div className="logo-menu-wrap">
<button
  className="dots-btn"
  type="button"
  onClick={() => setShowDotsMenu(!showDotsMenu)}
  aria-label="Menu"
>
  <svg width="20" height="16" viewBox="0 0 20 16" fill="none">
    <line x1="0" y1="1" x2="20" y2="1" stroke="currentColor" strokeWidth="1.6" />
    <line x1="0" y1="8" x2="20" y2="8" stroke="currentColor" strokeWidth="1.6" />
    <line x1="0" y1="15" x2="20" y2="15" stroke="currentColor" strokeWidth="1.6" />
  </svg>
</button>

  {showDotsMenu && (
    <div className="dots-dropdown">
     <Link to="/admin/login" onClick={() => setShowDotsMenu(false)}>Admin</Link>
    </div>
  )}

  <Link
    className="navbar-brand d-flex flex-column align-items-start"
    to="/"
  >
    <span className="signature-name">Faiza</span>
    <span className="signature-tag">HOME & DECOR</span>
  </Link>
</div>

        {/* Mobile Hamburger Toggle */}
        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMain"
          aria-controls="navbarMain"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Nav Links */}
        <div
          className="collapse navbar-collapse justify-content-end"
          id="navbarMain"
        >
          <ul className="navbar-nav align-items-lg-center">

           
            <li className="nav-item dropdown spaces-hover-dropdown">
  <Link className="nav-link-custom dropdown-toggle" to="/spaces">
    Spaces
  </Link>

  <ul className="dropdown-menu spaces-dropdown">
    <li>
      <Link className="dropdown-item" to="/spaces?space=living-room">
        Living Room
      </Link>
    </li>
    <li>
      <Link className="dropdown-item" to="/spaces?space=bedroom">
        Bedroom
      </Link>
    </li>
    <li>
      <Link className="dropdown-item" to="/spaces?space=kitchen">
        Kitchen
      </Link>
    </li>
    <li>
      <Link className="dropdown-item" to="/spaces?space=dining-room">
        Dining Room
      </Link>
    </li>
    <li><hr className="dropdown-divider" /></li>
    <li>
      <Link className="dropdown-item" to="/spaces?space=balcony">
        Balcony
      </Link>
    </li>
    <li>
      <Link className="dropdown-item" to="/spaces?space=lawn">
        Lawn
      </Link>
    </li>
    <li>
      <Link className="dropdown-item" to="/spaces?space=terrace">
        Terrace
      </Link>
    </li>
  </ul>
</li>
            

            <li className="nav-item">
              <Link className="nav-link-custom" to="/blog">
                Blog
              </Link>
            </li>

          <li className="nav-item">
  <Link className="nav-link-custom" to="/shop">
    Shop
  </Link>
</li>

            <li className="nav-item">
              <Link className="nav-link-custom" to="/about">
                About
              </Link>
            </li>
         


            {/* CTA Button */}
            <li className="nav-item ms-lg-4 mt-3 mt-lg-0">
              <Link className="btn-gold" to="/blog">
                Read Blog
              </Link>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
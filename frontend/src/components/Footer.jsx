import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Alex+Brush&family=DM+Mono:wght@400;500&family=Work+Sans:wght@300;400;500;600&display=swap');

        :root{
          --cream:#F8F1E7;
          --gold:#A9752E;
          --gold-light:#C99A4E;
        }

        .signature-name{
          font-family:'Alex Brush', cursive;
          color:#3F2E32;
          line-height:1;
        }
        .signature-tag{
          font-size:0.62rem;
          letter-spacing:0.35em;
          color:#8C6B72;
          font-weight:500;
          margin-top:2px;
        }
        .home-footer .signature-name{ color:var(--cream); }
        .home-footer .signature-tag{ color:var(--gold-light); }

        .home-footer{
          background:#1E1610;
          color:rgba(246,238,223,0.7);
          padding:4rem 0 2rem;
          font-family:'Work Sans', sans-serif;
        }
        .home-footer h6{
          font-family:'DM Mono', monospace;
          color:var(--gold-light);
          letter-spacing:0.12em;
          text-transform:uppercase;
          font-size:0.78rem;
          margin-bottom:1.2rem;
        }
        .home-footer a{
          color:rgba(246,238,223,0.7);
          display:block;
          margin-bottom:.6rem;
          font-size:0.92rem;
          transition:color .2s ease;
        }
        .home-footer a:hover{ color:var(--gold-light); }

        .footer-bottom{
          border-top:1px solid rgba(246,238,223,0.12);
          margin-top:2.5rem;
          padding-top:1.5rem;
          font-size:0.82rem;
        }

        .social-icon{
          width:36px; height:36px;
          border:1px solid rgba(246,238,223,0.25);
          border-radius:50%;
          display:inline-flex;
          align-items:center;
          justify-content:center;
          margin-right:.6rem;
          transition:all .2s ease;
          color:rgba(246,238,223,0.85);
        }
        .social-icon:hover{
          background:var(--gold);
          border-color:var(--gold);
          color:var(--cream);
        }
      `}</style>

      <footer className="home-footer">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-4">
              <Link
                className="navbar-brand d-flex flex-column mb-3"
                to="/"
                style={{ lineHeight: 1 }}
              >
                <span className="signature-name" style={{ fontSize: "2.2rem" }}>
                  Faiza
                </span>
                <span className="signature-tag">HOME &amp; DECOR</span>
              </Link>
              <p style={{ maxWidth: 280 }}>
                Stories, palettes and small details for people who want their
                home to feel like theirs.
              </p>
            </div>

            <div className="col-lg-2 col-6">
              <h6>Explore</h6>
              <Link to="/rooms">Living Room</Link>
              <Link to="/rooms">Bedroom</Link>
              <Link to="/rooms">Balcony</Link>
              <Link to="/rooms">Lawn</Link>
            </div>

            <div className="col-lg-2 col-6">
              <h6>Company</h6>
              <Link to="/about">About</Link>
              <Link to="/">Contact</Link>
              <Link to="/">Careers</Link>
            </div>

            <div className="col-lg-4">
              <h6>Follow Along</h6>
              <div className="d-flex">
                <Link to="/" className="social-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"/>
                  </svg>
                </Link>
                <Link to="/" className="social-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14zM8.34 18.34V9.75H5.67v8.59h2.67zM7 8.63a1.55 1.55 0 100-3.1 1.55 1.55 0 000 3.1zm11.34 9.71v-4.7c0-2.52-1.35-3.7-3.15-3.7-1.45 0-2.1.8-2.46 1.36v-1.17h-2.67c.03.75 0 8.21 0 8.21h2.67v-4.59c0-.25.02-.49.09-.67.2-.49.65-1 1.4-1 1 0 1.4.76 1.4 1.86v4.4h2.72z"/>
                  </svg>
                </Link>
                <Link to="/" className="social-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="3" y="3" width="18" height="18" rx="5"/>
                    <circle cx="12" cy="12" r="4"/>
                    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none"/>
                  </svg>
                </Link>
              </div>
            </div>
          </div>

          <div className="footer-bottom d-flex justify-content-between flex-wrap gap-2">
            <span>© 2026 Faiza Home &amp; Decor. All rights reserved.</span>
            <span>Made with warm light and good taste.</span>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;

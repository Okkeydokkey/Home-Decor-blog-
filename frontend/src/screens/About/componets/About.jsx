import React from "react";
import myImage from "../../../assets/about.png";


// Make sure Bootstrap is imported once in your project (e.g. in App.jsx or index.js):
// import "bootstrap/dist/css/bootstrap.min.css";
// import "bootstrap/dist/js/bootstrap.bundle.min.js";

function About() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Alex+Brush&family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,500;0,9..144,600;1,9..144,500&family=Work+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');

        :root{
          --cream:#F8F1E7;
          --cream-2:#EFE3D0;
          --ink:#241C15;
          --gold:#A9752E;
          --gold-light:#C99A4E;
          --wine:#6B2737;
          --wine-light:#8C3E52;
          --line: rgba(36,28,21,0.12);
        }

        .about-page{ background:var(--cream); }

        .about-page h1, .about-page h2, .about-page h3, .about-page h4{
          font-family:'Fraunces', serif;
          color:var(--ink);
          letter-spacing:-0.01em;
        }
        .about-page p, .about-page li{
          font-family:'Work Sans', sans-serif;
        }
        .eyebrow{
          font-family:'DM Mono', monospace;
          letter-spacing:0.18em;
          text-transform:uppercase;
          font-size:0.75rem;
          color:var(--wine);
          font-weight:500;
        }

        /* ---------- HERO BANNER ---------- */
        .about-hero{
          position:relative;
          height:260px;
          overflow:hidden;
        }
        .about-hero img{
          width:100%; height:100%;
          object-fit:cover;
        }
        .about-hero::after{
          content:"";
          position:absolute; inset:0;
          background:linear-gradient(to bottom, rgba(36,28,21,0.15), rgba(36,28,21,0.55));
        }
        .plant-badge{
          position:absolute;
          bottom:-34px; left:5%;
          width:74px; height:74px;
          background:var(--cream);
          border-radius:50%;
          display:flex;
          align-items:center;
          justify-content:center;
          box-shadow:0 15px 30px -10px rgba(36,28,21,0.35);
          border:3px solid var(--cream);
          z-index:3;
        }

        .about-title{
          padding:3.2rem 0 0;
        }

        /* ---------- CALLOUT CARDS ---------- */
        .callout{
          border-radius:8px;
          padding:1.6rem 1.8rem;
          border:1px solid var(--line);
        }
        .callout.intro{
          background:var(--cream-2);
        }
        .callout.tip{
          background:#F3E9D5;
          border-color:rgba(169,117,46,0.3);
        }
        .callout.tip strong{ color:var(--gold); }

        .split-card{
          border-radius:8px;
          padding:1.6rem 1.8rem;
          height:100%;
          border:1px solid var(--line);
        }
        .split-card.rose{ background:#F3E2E4; }
        .split-card.sage{ background:#E7ECE0; }
        .split-card h3{ font-size:1.15rem; margin-bottom:.7rem; }
        .split-card .accent{ font-style:italic; font-weight:600; }
        .split-card.rose .accent{ color:var(--wine); }
        .split-card.sage .accent{ color:#4C6B3A; }

        /* ---------- SIDEBAR ---------- */
        .side-notice{
          background:#F4E1DE;
          border:1px solid rgba(139,44,44,0.2);
          border-radius:8px;
          padding:1.4rem 1.5rem;
          display:flex;
          gap:.9rem;
        }
        .side-notice .flag{
          font-size:1.2rem;
          line-height:1;
        }
        .side-notice p{
          font-size:0.92rem;
          color:#4a2f2b;
          margin-bottom:0;
        }
        .side-notice strong{ color:var(--wine); }

        .review-toggle{
          display:flex;
          align-items:center;
          gap:.5rem;
          font-family:'Fraunces', serif;
          font-weight:600;
          font-size:1.05rem;
          color:var(--ink);
          margin:1.6rem 0 .9rem;
        }

        .feedback-box{
          background:var(--cream-2);
          border:1px solid var(--line);
          border-radius:8px;
          padding:1.2rem 1.4rem;
          font-size:0.9rem;
          color:#4a3c30;
        }

        .contact-card{
          background:var(--ink);
          border-radius:8px;
          padding:1.8rem;
          color:var(--cream);
          margin-top:1.6rem;
        }
        .contact-card h4{ color:var(--cream); font-size:1.2rem; }
        .contact-card p{ color:rgba(246,238,223,0.75); font-size:0.9rem; }
        .contact-card .btn-gold-sm{
          display:inline-block;
          background:var(--gold);
          color:var(--cream);
          font-weight:600;
          font-size:0.88rem;
          padding:.5rem 1.2rem;
          border-radius:2px;
          margin-top:.6rem;
        }
        .contact-card .btn-gold-sm:hover{ background:var(--gold-light); }

        @media (max-width: 767px){
          .about-hero{ height:200px; }
          .plant-badge{ width:60px; height:60px; left:20px; }
        }
      `}</style>

    <div>
        {/* ================= HERO BANNER ================= */}
    <div className="about-hero">
  <img
    src={myImage}
    alt="Cozy reading corner"
  />
</div>

        <div className="container about-title mb-5">
          <p className="eyebrow mb-2">About</p>
          <h1 className="display-5 mb-0">Hi, I'm Faiza</h1>
        </div>

        <div className="container pb-5">
          <div className="row g-5">
            {/* ================= MAIN CONTENT ================= */}
            <div className="col-lg-8">
              <div className="callout intro mb-4">
                <h2 className="h4 mb-3">Welcome to My Corner of the Internet</h2>
                <p className="mb-0">
                  I started this journal because I kept saving inspiration
                  photos and never doing anything with them. So I began
                  writing down what actually worked in my own home — the
                  colors, the mistakes, the little fixes — and it turned into
                  a place other people started visiting too.
                </p>
              </div>

              <div className="callout tip mb-5">
                <p className="mb-0">
                  <strong>A little philosophy:</strong> a home doesn't need to
                  match a magazine. It needs to hold the things you actually
                  use and love, arranged in a way that feels calm to come back to.
                </p>
              </div>

              <div className="row g-4 mb-5">
                <div className="col-md-6">
                  <div className="split-card rose">
                    <h3>How It Started</h3>
                    <p className="mb-0">
                      A rented apartment, a very small budget, and a
                      determination to make it feel <span className="accent">like mine</span> anyway.
                      Every room diary you read here started as a problem I
                      had to solve in my own space first.
                    </p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="split-card sage">
                    <h3>What I Believe</h3>
                    <p className="mb-0">
                      Good design should feel <span className="accent">lived in, not staged</span>.
                      I write about durable materials, honest budgets, and
                      spaces that age well instead of trends that don't.
                    </p>
                  </div>
                </div>
              </div>

              <h3 className="h5 mb-3">What You'll Find Here</h3>
              <ul className="mb-0" style={{ color: "#4a3c30", lineHeight: 1.9 }}>
                <li>Real room makeovers, budgets included</li>
                <li>Palette and material guides for every space</li>
                <li>Small-space and rental-friendly ideas</li>
                <li>Honest reviews of things I've actually bought</li>
              </ul>
            </div>

            {/* ================= SIDEBAR ================= */}
            <div className="col-lg-4">
              <div className="side-notice">
                <span className="flag">📌</span>
                <p>
                  <strong>New here?</strong> Start with the Room Diaries
                  section — it's the best introduction to how I think about
                  a space before touching a single piece of furniture.
                </p>
              </div>

              <div className="review-toggle">
                <span>▸</span> Say Hello
              </div>
              <div className="feedback-box">
                Have a room you're stuck on, or a story idea you'd love to see
                here? I read every message myself.
              </div>

              <div className="contact-card">
                <h4>Let's Talk Homes</h4>
                <p className="mb-0">
                  Questions, collaborations, or just want to share a photo of
                  your own cozy corner — I'd love to hear from you.
                </p>
                <a href="mailto:hello@faizahomeanddecor.com" className="btn-gold-sm">
                  Get in Touch
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default About;


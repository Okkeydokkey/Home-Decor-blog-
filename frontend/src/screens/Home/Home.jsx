import React from "react";
import furniture from "../../assets/furniture.png";
import livingImg from "../../assets/living.png";
import bedroomImg from "../../assets/bedroom.png";
import kitchenImg from "../../assets/kitchen.png";
import lawnImg from "../../assets/lawn.png";
import diningImg from "../../assets/diningroom.png";
import balconyImg from "../../assets/balcony.png";
import goldenHourImg from "../../assets/golden hour.png";
import beddyImg from "../../assets/beddy.png";
import dinnImg from "../../assets/dining.png";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      {/* ================= INLINE THEME STYLES ================= */}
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

        body{
          background:var(--cream);
          color:var(--ink);
          font-family:'Work Sans', sans-serif;
        }

        .home-page h1, .home-page h2, .home-page h3, .home-page h4, .display-serif{
          font-family:'Fraunces', serif;
          color:var(--ink);
          letter-spacing:-0.01em;
        }

        .eyebrow{
          font-family:'DM Mono', monospace;
          letter-spacing:0.18em;
          text-transform:uppercase;
          font-size:0.75rem;
          color:var(--wine);
          font-weight:500;
        }

        /* ---------- HERO ---------- */
        .hero{ padding:1.5rem 0 4rem; position:relative; }
        .hero-copy p.lead-text{
          font-size:1.08rem;
          color:#4a3c30;
          max-width:420px;
          line-height:1.75;
        }
        .swash{ position:relative; display:inline-block; }
        .swash svg{ position:absolute; bottom:-14px; left:0; width:100%; height:14px; }

        .arch-frame{ position:relative; width:100%; max-width:460px; margin-left:auto; }
        .arch-frame .frame-bg{
          position:absolute; top:28px; left:28px;
          width:100%; height:100%;
          background:var(--wine);
          border-radius:220px 220px 12px 12px;
          z-index:0;
        }
        .arch-frame img{
          position:relative; z-index:1;
          width:100%; height:520px;
          object-fit:cover;
          border-radius:220px 220px 12px 12px;
          border:6px solid var(--cream);
          box-shadow:0 25px 50px -20px rgba(43,32,24,0.45);
        }
        /* ---------- AUTHOR INTRO BAND ---------- */
        .author-band{
          background:var(--cream-2);
          padding:5rem 0;
          border-top:1px solid var(--line);
          border-bottom:1px solid var(--line);
        }
        .author-photo-frame{
          position:relative;
          width:100%;
          max-width:280px;
        }
        .author-photo-frame .frame-bg{
          position:absolute;
          top:16px; left:16px;
          width:100%; height:100%;
          background:var(--gold);
          border-radius:140px 140px 12px 12px;
          z-index:0;
        }
        .author-photo-frame img{
          position:relative; z-index:1;
          width:100%; height:320px;
          object-fit:cover;
          border-radius:140px 140px 12px 12px;
          border:5px solid var(--cream);
          box-shadow:0 20px 40px -18px rgba(36,28,21,0.4);
        }
        .author-band blockquote{
          font-family:'Fraunces', serif;
          font-style:italic;
          font-size:1.5rem;
          color:var(--ink);
          line-height:1.55;
          margin-bottom:1.2rem;
        }
        .author-signature{
          font-family:'Alex Brush', cursive;
          font-size:2.2rem;
          color:var(--wine);
        }

        /* ---------- ROOM CATEGORIES ---------- */
        .rooms-section{ padding:6rem 0; }
        .room-card{ position:relative; border-radius:200px 200px 8px 8px; overflow:hidden; height:400px; display:block; isolation:isolate; }
        .room-card img{ width:100%; height:100%; object-fit:cover; transition:transform .6s ease; }
        .room-card:hover img{ transform:scale(1.08); }
        .room-card::after{
          content:""; position:absolute; inset:0;
          background:linear-gradient(to top, rgba(20,14,9,0.85) 0%, rgba(20,14,9,0.1) 55%, transparent 100%);
        }
        .room-card .room-label{ position:absolute; bottom:1.6rem; left:0; right:0; z-index:2; text-align:center; color:var(--cream); }
        .room-card .room-label .eyebrow{ color:var(--gold-light); }
        .room-card .room-label h3{ color:var(--cream); font-size:1.5rem; margin-bottom:0; }

        /* ---------- BLOG CARDS ---------- */
        .blog-section{ background:var(--cream-2); padding:6rem 0; }
        .blog-card{ background:var(--cream); border-radius:6px; overflow:hidden; height:100%; border:1px solid var(--line); transition:transform .3s ease, box-shadow .3s ease; }
        .blog-card:hover{ transform:translateY(-6px); box-shadow:0 25px 40px -20px rgba(43,32,24,0.25); }
        .blog-card img{ width:100%; height:230px; object-fit:cover; }
        .blog-card .card-body{ padding:1.6rem; }
        .blog-card h4{ font-size:1.25rem; margin:.6rem 0 .8rem; }
        .blog-card p{ color:#5a4c3f; font-size:0.92rem; line-height:1.6; }
        .read-link{ color:var(--wine); font-weight:600; font-size:0.9rem; border-bottom:1px solid var(--wine); padding-bottom:2px; }
        .read-link:hover{ color:var(--gold); border-color:var(--gold); }

        /* ---------- QUOTE BAND ---------- */
        .quote-band{ background:var(--ink); padding:6rem 0; text-align:center; position:relative; }
        .quote-band::before{
  content:"\\201C"; font-family:'Fraunces', serif; font-size:8rem; color:var(--gold);
  opacity:0.35; position:absolute; top:0; left:50%; transform:translateX(-50%); line-height:1;
}
        .quote-band p{ font-family:'Fraunces', serif; font-style:italic; font-weight:500; font-size:1.9rem; color:var(--cream); max-width:750px; margin:1.5rem auto 1.2rem; line-height:1.5; }
        .quote-band .attrib{ font-family:'DM Mono', monospace; color:var(--gold-light); font-size:0.85rem; letter-spacing:0.1em; text-transform:uppercase; }

        /* ---------- NEWSLETTER ---------- */
        .newsletter{ background:linear-gradient(120deg, var(--gold) 0%, var(--wine) 100%); padding:4.5rem 0; }
        .newsletter h3{ color:var(--cream); font-size:2rem; }
        .newsletter p{ color:rgba(246,238,223,0.9); }
        .newsletter-form{ background:var(--cream); border-radius:50px; padding:.4rem; display:flex; max-width:460px; }
        .newsletter-form input{ border:none; background:transparent; outline:none; padding:0 1.2rem; flex:1; font-family:'Work Sans', sans-serif; color:var(--ink); }
        .newsletter-form button{ background:var(--ink); color:var(--cream); border:none; border-radius:50px; padding:.7rem 1.6rem; font-weight:600; white-space:nowrap; }

        /* ---------- FOOTER ---------- */
        .home-footer{ background:#1E1610; color:rgba(246,238,223,0.7); padding:4rem 0 2rem; }
        .home-footer h6{ font-family:'DM Mono', monospace; color:var(--gold-light); letter-spacing:0.12em; text-transform:uppercase; font-size:0.78rem; margin-bottom:1.2rem; }
        .home-footer a{ color:rgba(246,238,223,0.7); display:block; margin-bottom:.6rem; font-size:0.92rem; transition:color .2s ease; }
        .home-footer a:hover{ color:var(--gold-light); }
        .footer-bottom{ border-top:1px solid rgba(246,238,223,0.12); margin-top:2.5rem; padding-top:1.5rem; font-size:0.82rem; }
        .social-icon{ width:36px; height:36px; border:1px solid rgba(246,238,223,0.25); border-radius:50%; display:inline-flex; align-items:center; justify-content:center; margin-right:.6rem; transition:all .2s ease; }
        .social-icon:hover{ background:var(--gold); border-color:var(--gold); }

        @media (max-width: 767px){
          .arch-frame{ max-width:100%; margin-top:3rem; }
          .quote-band p{ font-size:1.4rem; }
        }
      `}</style>

      <div className="home-page">
  
        <section className="hero">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-6 hero-copy">
                <p className="eyebrow mb-3">Room Diaries</p>
                <h1 className="display-4 mb-4" style={{ lineHeight: 1.12 }}>
                  Warm, Rustic &amp;
                  <br />
                  <span className="swash">
                    Timeless
                    <svg viewBox="0 0 200 14" preserveAspectRatio="none">
                      <path
                        d="M2 10 Q 50 2, 100 8 T 198 6"
                        stroke="#B7862C"
                        strokeWidth="3"
                        fill="none"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>{" "}
                  Corners
                </h1>
                <p className="lead-text mb-4">
                  Every room tells a story. From sun-lit living rooms to quiet
                  study nooks, discover ideas, palettes and little details that
                  turn a house into a home.
                </p>
                <div className="d-flex gap-3 flex-wrap">
                  <a href="#blog" className="btn-gold">Read the Blog</a>
                  <Link to="/rooms" className="btn-outline-ink">Explore Rooms →</Link>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="arch-frame">
                  <div className="frame-bg"></div>
                  <img src={furniture} alt="Warm rustic living room" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= MEET FAIZA (author intro) ================= */}
        <section className="author-band">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-4 text-center text-lg-start">
                <div className="author-photo-frame mx-auto mx-lg-0">
                  <div className="frame-bg"></div>
                  <img
                    src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=80"
                    alt="Faiza"
                  />
                </div>
              </div>
              <div className="col-lg-8">
                <p className="eyebrow mb-2">The Person Behind the Pages</p>
                <blockquote>
                  "I started this journal to prove that a home doesn't need to
                  be perfect to feel beautiful — it just needs a little
                  intention in every corner."
                </blockquote>
                <span className="author-signature">Faiza</span>
              </div>
            </div>
          </div>
        </section>

        {/* ================= ROOM CATEGORIES ================= */}
        <section className="rooms-section" id="rooms">
          <div className="container">
            <div className="text-center mb-5">
              <p className="eyebrow mb-2">Step Inside</p>
              <h2 className="display-5">Every Corner Has a Character</h2>
            </div>
            <div className="row g-4">
              {[
                { n: "01", title: "Living Room", img: livingImg },
                { n: "02", title: "Bedroom", img: bedroomImg },
                { n: "03", title: "Kitchen", img: kitchenImg },
                { n: "04", title: "Dining Room", img: diningImg },
                { n: "05", title: "Balcony", img: balconyImg },
                { n: "06", title: "Lawn", img: lawnImg },
              ].map((room) => (
                <div className="col-lg-4 col-md-6" key={room.n}>
                  <Link to="/" className="room-card">
                    <img src={room.img} alt={room.title} />
                    <div className="room-label">
                      <p className="eyebrow mb-1">{room.n}</p>
                      <h3>{room.title}</h3>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= BLOG CARDS ================= */}
        <section className="blog-section" id="blog">
          <div className="container">
            <div className="d-flex justify-content-between align-items-end mb-5 flex-wrap gap-3">
              <div>
                <p className="eyebrow mb-2">From the Journal</p>
                <h2 className="display-6">Latest Room Diaries</h2>
              </div>
              <Link to="/blog" className="btn-outline-ink">View All Stories</Link>
            </div>
            <div className="row g-4">
              {[
                {
                  slug: "golden-hour-every-hour",
                  tag: "Living Room",
                  title: "Golden Hour, Every Hour",
                  text: "How warm brass fixtures and linen drapes turn ordinary afternoon light into something worth staying home for.",
                  img: goldenHourImg,
                },
                {
                   slug: "the-case-for-a-reading-nook",
                  tag: "Bedroom",
                  title: "The Case for a Reading Nook",
                  text: "A worn armchair, a low lamp and one good rug — the quiet corner every bedroom deserves.",
                  img: beddyImg,
                },
                {
                  slug: "set-the-table-like-you-mean-it",   
                  tag: "Dining",
                  title: "Set the Table Like You Mean It",
                  text: "Terracotta plates, mismatched candles and a table that asks people to linger a little longer.",
                  img: dinnImg,
                },
              ].map((post, i) => (
                <div className="col-lg-4 col-md-6" key={i}>
                  <div className="blog-card">
                    <img src={post.img} alt={post.title} />
                    <div className="card-body">
                      <p className="eyebrow mb-0">{post.tag}</p>
                      <h4>{post.title}</h4>
                      <p>{post.text}</p>
                      <Link to={`/static-blog/${post.slug}`} className="read-link">
  Read Story
</Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= QUOTE BAND ================= */}
        <section className="quote-band">
          <div className="container">
            <p>
              A house becomes a home the moment its corners start to feel like
              memories, not just decoration.
            </p>
            <p className="attrib">— Faiza's Journal</p>
          </div>
        </section>

        {/* ================= NEWSLETTER ================= */}
        <section className="newsletter">
          <div className="container">
            <div className="row align-items-center g-4">
              <div className="col-lg-6">
                <h3>Get warmer ideas in your inbox.</h3>
                <p className="mb-0">One story a week. No clutter, just corners worth copying.</p>
              </div>
              <div className="col-lg-6">
                <form
                  className="newsletter-form ms-lg-auto"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <input type="email" placeholder="you@example.com" required />
                  <button type="submit">Subscribe</button>
                </form>
              </div>
            </div>
          </div>
        </section>

       
      </div>
    </>
  );
}

export default Home;

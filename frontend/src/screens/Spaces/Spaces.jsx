import React, { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import blogPosts from "../../data/blogPosts";
import featuredPosts from "../../data/featuredPosts";

const spaceFilters = [
  { label: "All", value: "all" },
  { label: "Living Room", value: "living-room" },
  { label: "Bedroom", value: "bedroom" },
  { label: "Kitchen", value: "kitchen" },
  { label: "Dining Room", value: "dining-room" },
  { label: "Balcony", value: "balcony" },
  { label: "Lawn", value: "lawn" },
  { label: "Terrace", value: "terrace" },
];

const allPosts = [...blogPosts, ...featuredPosts];

function Spaces() {
  const [searchParams] = useSearchParams();
  const initial = searchParams.get("space") || "all";
  const [activeFilter, setActiveFilter] = useState(initial);

  const filteredPosts =
    activeFilter === "all"
      ? allPosts
      : allPosts.filter((p) => p.space === activeFilter);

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

        .spaces-page{ background:var(--cream); min-height:100vh; }

        .spaces-page h1{
          font-family:'Fraunces', serif;
          color:var(--ink);
          letter-spacing:-0.01em;
        }
        .spaces-eyebrow{
          font-family:'DM Mono', monospace;
          letter-spacing:0.18em;
          text-transform:uppercase;
          font-size:0.75rem;
          color:var(--wine);
          font-weight:500;
        }

        /* ---------- HERO (matches Blog page) ---------- */
        .spaces-hero{
          padding:4.5rem 0 2rem;
          text-align:center;
          position:relative;
        }
        .spaces-hero h1{
          position:relative;
          display:inline-block;
        }
        .spaces-hero .script-accent{
          display:block;
          font-family:'Alex Brush', cursive;
          font-size:1.9rem;
          color:var(--gold);
          margin-bottom:-0.6rem;
        }
        .lead-wrap{
          max-width:600px;
          margin:1.3rem auto 0;
          position:relative;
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

        /* ---------- FILTER PILLS ---------- */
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
        .filter-pill:hover{
          border-color:var(--gold);
          color:var(--gold);
        }
        .filter-pill.active{
          background:var(--wine);
          border-color:var(--wine);
          color:var(--cream);
        }

        /* ---------- CARDS (matches Blog page) ---------- */
        .space-card{
          display:block;
          text-decoration:none;
          color:inherit;
          height:100%;
        }
        .space-card .img-frame{
          overflow:hidden;
          border-radius:10px;
          margin-bottom:1.1rem;
          box-shadow:0 10px 26px rgba(36,28,21,0.10);
          transition:box-shadow .3s ease, transform .3s ease;
        }
        .space-card img{
          width:100%;
          height:300px;
          object-fit:cover;
          display:block;
          transition:transform .5s ease;
        }
        .space-card:hover .img-frame{
          box-shadow:0 16px 34px rgba(36,28,21,0.18);
          transform:translateY(-4px);
        }
        .space-card:hover img{ transform:scale(1.06); }
        .space-card p.tag-line{
          font-family:'DM Mono', monospace;
          font-size:0.7rem;
          letter-spacing:0.14em;
          text-transform:uppercase;
          color:var(--gold);
          margin-bottom:.5rem;
        }
        .space-card h3{
          font-family:'Fraunces', serif;
          font-size:1.25rem;
          line-height:1.4;
          color:var(--ink);
          margin-bottom:0.5rem;
          transition:color .25s ease;
        }
        .space-card:hover h3{ color:var(--wine); }
        .space-card .read-hint{
          font-family:'Work Sans', sans-serif;
          font-size:0.82rem;
          font-weight:600;
          color:var(--wine);
          opacity:0;
          transform:translateX(-4px);
          transition:opacity .25s ease, transform .25s ease;
        }
        .space-card:hover .read-hint{
          opacity:1;
          transform:translateX(0);
        }

        .empty-state{
          text-align:center;
          padding:3rem 0;
          font-family:'Work Sans', sans-serif;
          color:#6b5f4f;
        }
      `}</style>

      <div className="spaces-page">
        <section className="spaces-hero">
          <div className="container">
            <p className="spaces-eyebrow mb-2">The Journal</p>
            <h1 className="display-5 mb-0">
              <span className="script-accent">explore by room</span>
              Spaces
            </h1>
            <div className="lead-wrap">
              <p className="lead-text">
                Browse ideas room by room — pick a space below to see everything we've styled for it.
              </p>
              <div className="lead-underline"></div>
            </div>

            <div className="filter-row">
              {spaceFilters.map((f) => (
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
            {filteredPosts.length === 0 ? (
              <p className="empty-state">No stories in this space yet — check back soon.</p>
            ) : (
              <div className="row g-4 g-lg-5">
                {filteredPosts.map((post) => (
                  <div className="col-lg-3 col-md-6" key={post.slug}>
                    <Link to={`/blog/${post.slug}`} className="space-card">
                      <div className="img-frame">
                        <img src={post.img} alt={post.title} />
                      </div>
                      <p className="tag-line">{post.tag}</p>
                      <h3>{post.title}</h3>
                      <span className="read-hint">Read the story →</span>
                    </Link>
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

export default Spaces;

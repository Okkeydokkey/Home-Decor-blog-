import React from "react";
import { Link } from "react-router-dom";


// Replace these with your actual assets — same pattern as Home.jsx
import livingImg from "../../assets/living.png";
import bedroomImg from "../../assets/bedroom.png";
import kitchenImg from "../../assets/kitchen.png";
import diningImg from "../../assets/diningroom.png";
import balconyImg from "../../assets/balcony.png";
import lawnImg from "../../assets/lawn.png";

function Rooms() {
  const roomPosts = [
    {
      tag: "Living Room",
      title: "Golden Hour, Every Hour",
      text: "How warm brass fixtures and linen drapes turn ordinary afternoon light into something worth staying home for.",
      img: livingImg,
    },
    {
      tag: "Bedroom",
      title: "The Case for a Reading Nook",
      text: "A worn armchair, a low lamp and one good rug — the quiet corner every bedroom deserves.",
      img: bedroomImg,
    },
    {
      tag: "Kitchen",
      title: "Small Kitchen, Big Character",
      text: "Open shelving, warm brass hardware and one bold tile choice — proof a small kitchen can still feel intentional.",
      img: kitchenImg,
    },
    {
      tag: "Dining",
      title: "Set the Table Like You Mean It",
      text: "Terracotta plates, mismatched candles and a table that asks people to linger a little longer.",
      img: diningImg,
    },
    {
      tag: "Balcony",
      title: "A Balcony Worth Sitting On",
      text: "Two chairs, a small side table and enough plants to make eight square feet feel like a whole room.",
      img: balconyImg,
    },
    {
      tag: "Lawn",
      title: "Bringing the Indoors Out",
      text: "Outdoor rugs, string lights and cushions that don't mind a little weather — the lawn as an extra living room.",
      img: lawnImg,
    },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,500;0,9..144,600;1,9..144,500&family=Work+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');

        :root{
          --cream:#F8F1E7;
          --cream-2:#EFE3D0;
          --ink:#241C15;
          --gold:#A9752E;
          --gold-light:#C99A4E;
          --wine:#6B2737;
          --line: rgba(36,28,21,0.12);
        }

        .rooms-page{ background:var(--cream); min-height:100vh; }

        .rooms-page h1, .rooms-page h2, .rooms-page h3{
          font-family:'Fraunces', serif;
          color:var(--ink);
          letter-spacing:-0.01em;
        }
        .rooms-page p, .rooms-page li{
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

        .rooms-hero{
          padding:4rem 0 3rem;
          text-align:center;
        }
        .rooms-hero p.lead-text{
          max-width:600px;
          margin:1rem auto 0;
          color:#4a3c30;
          font-size:1.05rem;
          line-height:1.7;
        }

        .rooms-grid{ padding:2rem 0 6rem; }

        .blog-card{
          background:var(--cream-2);
          border-radius:6px;
          overflow:hidden;
          height:100%;
          border:1px solid var(--line);
          transition:transform .3s ease, box-shadow .3s ease;
        }
        .blog-card:hover{
          transform:translateY(-6px);
          box-shadow:0 25px 40px -20px rgba(43,32,24,0.25);
        }
        .blog-card img{ width:100%; height:230px; object-fit:cover; }
        .blog-card .card-body{ padding:1.6rem; }
        .blog-card h3{ font-size:1.25rem; margin:.6rem 0 .8rem; }
        .blog-card p{ color:#5a4c3f; font-size:0.92rem; line-height:1.6; }
        .read-link{
          color:var(--wine);
          font-weight:600;
          font-size:0.9rem;
          border-bottom:1px solid var(--wine);
          padding-bottom:2px;
          text-decoration:none;
        }
        .read-link:hover{ color:var(--gold); border-color:var(--gold); }
      `}</style>

      <div className="rooms-page">
       

        {/* ================= PAGE HERO ================= */}
        <section className="rooms-hero">
          <div className="container">
            <p className="eyebrow mb-2">Room Diaries</p>
            <h1 className="display-5 mb-0">Every Room Has a Story</h1>
            <p className="lead-text">
              A collection of real corners, small fixes and honest budgets —
              organized by the room they live in.
            </p>
          </div>
        </section>

        {/* ================= ROOMS GRID ================= */}
        <section className="rooms-grid">
          <div className="container">
            <div className="row g-4">
              {roomPosts.map((post, i) => (
                <div className="col-lg-4 col-md-6" key={i}>
                  <div className="blog-card">
                    <img src={post.img} alt={post.title} />
                    <div className="card-body">
                      <p className="eyebrow mb-0">{post.tag}</p>
                      <h3>{post.title}</h3>
                      <p>{post.text}</p>
                      <Link to="/" className="read-link">Read Story</Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        
      </div>
    </>
  );
}

export default Rooms;

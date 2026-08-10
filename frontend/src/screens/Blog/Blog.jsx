import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllBlogPosts } from "../../services/blogService";

function Blog() {
  const [blogPosts, setBlogPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPosts() {
      try {
        const posts = await getAllBlogPosts();
        setBlogPosts(posts);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadPosts();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,500;0,9..144,600;1,9..144,500&family=Alex+Brush&family=Work+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');

        :root{
          --cream:#F8F1E7;
          --cream-2:#EFE3D0;
          --ink:#241C15;
          --gold:#A9752E;
          --wine:#6B2737;
          --line: rgba(36,28,21,0.12);
        }

        .blog-listing-page{ background:var(--cream); min-height:100vh; }

        .blog-listing-page h1, .blog-listing-page h3{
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

        .blog-listing-hero{
          padding:4.5rem 0 3rem;
          text-align:center;
          position:relative;
        }
        .blog-listing-hero h1{
          position:relative;
          display:inline-block;
        }
        .blog-listing-hero .script-accent{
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

        .blog-teaser{
          display:block;
          text-decoration:none;
          color:inherit;
          height:100%;
        }
        .blog-teaser .img-frame{
          overflow:hidden;
          border-radius:10px;
          margin-bottom:1.1rem;
          box-shadow:0 10px 26px rgba(36,28,21,0.10);
          transition:box-shadow .3s ease, transform .3s ease;
        }
        .blog-teaser img{
          width:100%;
          height:300px;
          object-fit:cover;
          display:block;
          transition:transform .5s ease;
        }
        .blog-teaser:hover .img-frame{
          box-shadow:0 16px 34px rgba(36,28,21,0.18);
          transform:translateY(-4px);
        }
        .blog-teaser:hover img{
          transform:scale(1.06);
        }
        .blog-teaser p.tag-line{
          font-family:'DM Mono', monospace;
          font-size:0.7rem;
          letter-spacing:0.14em;
          text-transform:uppercase;
          color:var(--gold);
          margin-bottom:.5rem;
        }
        .blog-teaser h3{
          font-size:1.25rem;
          line-height:1.4;
          color:var(--ink);
          margin-bottom:0.5rem;
          transition:color .25s ease;
        }
        .blog-teaser:hover h3{
          color:var(--wine);
        }
        .blog-teaser .read-hint{
          font-family:'Work Sans', sans-serif;
          font-size:0.82rem;
          font-weight:600;
          color:var(--wine);
          opacity:0;
          transform:translateX(-4px);
          transition:opacity .25s ease, transform .25s ease;
        }
        .blog-teaser:hover .read-hint{
          opacity:1;
          transform:translateX(0);
        }
      `}</style>

      <div className="blog-listing-page">
        <section className="blog-listing-hero">
          <div className="container">
            <p className="eyebrow mb-2">The Journal</p>
            <h1 className="display-5 mb-0">
              <span className="script-accent">stories from home</span>
              Blog
            </h1>
            <div className="lead-wrap">
              <p className="lead-text">
                Real rooms, honest budgets and the small fixes that actually made a difference.
              </p>
              <div className="lead-underline"></div>
            </div>
          </div>
        </section>

        <section className="pb-5">
          <div className="container">
            {loading && <p className="text-center">Loading...</p>}
            {error && <p className="text-center text-danger">{error}</p>}
            <div className="row g-4 g-lg-5">
              {blogPosts.map((post) => (
                <div className="col-lg-3 col-md-6" key={post.slug}>
                  <Link to={`/blog/${post.slug}`} className="blog-teaser">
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
          </div>
        </section>
      </div>
    </>
  );
}

export default Blog;
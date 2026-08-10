import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getBlogPostBySlug } from "../../services/blogService";

function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPost() {
      setLoading(true);
      setError("");
      try {
        const data = await getBlogPostBySlug(slug);
        setPost(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadPost();
  }, [slug]);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <p>Loading...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="container py-5 text-center">
        <h2>Post not found</h2>
        <Link to="/blog">← Back to Blog</Link>
      </div>
    );
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Alex+Brush&family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,500;0,9..144,600;1,9..144,500&family=Work+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');

        :root{
          --cream:#F8F1E7;
          --cream-2:#EFE3D0;
          --ink:#241C15;
          --gold:#A9752E;
          --wine:#6B2737;
          --line: rgba(36,28,21,0.12);
        }

        .blog-post-page{ background:var(--cream); min-height:100vh; }

        .blog-post-page h1{
          font-family:'Fraunces', serif;
          color:var(--ink);
          letter-spacing:-0.01em;
          font-size:2.4rem;
          line-height:1.25;
        }
        .blog-post-page p, .blog-post-page li{
          font-family:'Work Sans', sans-serif;
        }

        .breadcrumb-row{
          font-family:'DM Mono', monospace;
          font-size:0.78rem;
          letter-spacing:0.05em;
          color:#7a6a5c;
        }
        .breadcrumb-row a{
          color:var(--wine);
          text-decoration:underline;
        }

        .post-tag{
          font-family:'DM Mono', monospace;
          font-size:0.72rem;
          letter-spacing:0.15em;
          text-transform:uppercase;
          color:var(--gold);
          font-weight:600;
        }

        .post-hero-img{
          width:100%;
          max-height:460px;
          object-fit:cover;
          border-radius:8px;
          margin:2rem 0;
        }

        .post-body p{
          font-size:1.02rem;
          line-height:1.85;
          color:#3a2e24;
          margin-bottom:1.4rem;
        }

        .sidebar-heading{
          font-family:'Alex Brush', cursive;
          font-size:1.7rem;
          color:var(--wine);
          text-align:center;
          margin-bottom:.5rem;
        }
        .search-box{
          position:relative;
          margin-bottom:2.2rem;
        }
        .search-box input{
          width:100%;
          padding:.7rem 2.6rem .7rem 1rem;
          border:1px solid var(--line);
          border-radius:4px;
          background:var(--cream-2);
          font-family:'Work Sans', sans-serif;
          font-size:0.9rem;
        }
        .search-box input:focus{ outline:2px solid var(--gold); }
        .search-box .search-icon{
          position:absolute;
          right:.8rem; top:50%;
          transform:translateY(-50%);
          color:var(--wine);
        }

        .sidebar-connect{
          text-align:center;
          margin-top:2.5rem;
        }
        .sidebar-connect p.script{
          font-family:'Alex Brush', cursive;
          font-size:1.4rem;
          color:#8C6B72;
          margin-bottom:1rem;
        }
        .sidebar-connect .icon-row{
          display:flex;
          justify-content:center;
          gap:1.1rem;
        }
        .sidebar-connect .icon-row a{
          color:var(--ink);
          transition:color .2s ease;
        }
        .sidebar-connect .icon-row a:hover{ color:var(--gold); }

        .back-link{
          display:inline-block;
          margin-top:2.5rem;
          color:var(--wine);
          font-weight:600;
          border-bottom:1px solid var(--wine);
          text-decoration:none;
        }
        .back-link:hover{ color:var(--gold); border-color:var(--gold); }
      `}</style>

      <div className="blog-post-page">
        <div className="container py-5">
          <div className="row g-5">
            <div className="col-lg-8">
              <p className="breadcrumb-row mb-4">
                <Link to="/">Home</Link> / <Link to="/blog">Blog</Link> / {post.title}
              </p>

              <h1 className="mb-2">{post.title}</h1>
              <p className="post-tag mb-4">{post.tag}</p>

              <img src={post.img} alt={post.title} className="post-hero-img" />

              <div className="post-body">
                {post.content.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <Link to="/blog" className="back-link">← Back to All Stories</Link>
            </div>

            <div className="col-lg-4">
              <p className="sidebar-heading">find what you're looking for</p>
              <div className="search-box">
                <input type="text" placeholder="Search..." />
                <span className="search-icon">🔍</span>
              </div>

              <div className="sidebar-connect">
                <p className="script">let's connect</p>
                <div className="icon-row">
                  <a href="/" aria-label="Email">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="M2 6l10 7 10-7" />
                    </svg>
                  </a>
                  <a href="/" aria-label="Instagram">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
                    </svg>
                  </a>
                  <a href="/" aria-label="Pinterest">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M9 17c1-3 1.5-5.2 1.5-7a2.5 2.5 0 015 0c0 1.8-1 3.5-2.5 3.5s-2-1-2-2" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default BlogPost;
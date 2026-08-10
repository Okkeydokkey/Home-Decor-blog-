import React from "react";
import { Link, useParams } from "react-router-dom";
import featuredPosts from "../data/featuredPosts"; // path apne project ke hisaab se check kar lena

function StaticBlogPost() {
  const { slug } = useParams();

  const post = featuredPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="container py-5 text-center">
        <h2>Post not found</h2>
        <Link to="/">← Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <Link to="/">← Back to Home</Link>

      <h1 className="mt-4">{post.title}</h1>
      <p>{post.tag}</p>

      <img
        src={post.img}
        alt={post.title}
        style={{
          width: "100%",
          maxHeight: "450px",
          objectFit: "cover",
          margin: "30px 0",
        }}
      />

      {post.content.map((para, index) => (
        <p key={index}>{para}</p>
      ))}
    </div>
  );
}

export default StaticBlogPost;
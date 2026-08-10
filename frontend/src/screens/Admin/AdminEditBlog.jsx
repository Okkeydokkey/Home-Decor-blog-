import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";

import { getBlogPostBySlug, updateBlogPost } from "../../services/blogService";

const spaceOptions = [
  { label: "None", value: "" },
  { label: "Living Room", value: "living-room" },
  { label: "Bedroom", value: "bedroom" },
  { label: "Kitchen", value: "kitchen" },
  { label: "Dining Room", value: "dining-room" },
  { label: "Balcony", value: "balcony" },
  { label: "Lawn", value: "lawn" },
  { label: "Terrace", value: "terrace" },
];

function AdminEditBlog() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [title, setTitle] = useState("");
  const [tag, setTag] = useState("");
  const [space, setSpace] = useState("");
  const [content, setContent] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getBlogPostBySlug(slug).then((post) => {
      if (!post) {
        setNotFound(true);
        setLoading(false);
        return;
      }
      setTitle(post.title);
      setTag(post.tag);
      setSpace(post.space || "");
      setContent(post.content.join("\n\n"));
      setImagePreview(post.img);
      setLoading(false);
    });
  }, [slug]);

  function handleImageChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!title.trim() || !content.trim()) {
      setError("Title and content are required.");
      return;
    }

    setSaving(true);

    try {
      const formData = new FormData();
      formData.append("title", title.trim());
      formData.append("tag", tag.trim() || "Journal");
      formData.append("space", space);
      formData.append("content", content);
      if (imageFile) formData.append("image", imageFile);

      await updateBlogPost(slug, formData);
      navigate("/admin/manage-blogs");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p>Loading…</p>;

  if (notFound) {
    return (
      <div>
        <h1>Post not found</h1>
        <Link to="/admin/manage-blogs">← Back to Manage Blogs</Link>
      </div>
    );
  }

  return (
    <div>
      <style>{`
        .admin-content h1{ font-family:'Fraunces', serif; color:#241C15; margin-bottom:1.6rem; }
        .admin-form label{ font-size:0.88rem; font-weight:600; color:#241C15; display:block; margin-bottom:.4rem; }
        .admin-form .field{ margin-bottom:1.4rem; max-width:560px; }
        .admin-form input[type="text"],
        .admin-form textarea,
        .admin-form select{
          width:100%;
          padding:.65rem .8rem;
          border:1px solid rgba(36,28,21,0.15);
          border-radius:6px;
          font-family:'Work Sans', sans-serif;
          font-size:0.9rem;
        }
        .admin-form textarea{ min-height:180px; resize:vertical; }
        .img-preview{ width:220px; height:150px; object-fit:cover; border-radius:6px; margin-top:.8rem; }
        .submit-btn{
          background:#6B2737; color:#fff; border:none; padding:.75rem 1.6rem;
          border-radius:6px; font-weight:600; cursor:pointer;
        }
        .submit-btn:hover{ background:#A9752E; }
        .submit-btn:disabled{ opacity:0.6; cursor:not-allowed; }
        .form-error{ color:#B3261E; font-size:0.85rem; margin-bottom:1rem; }
      `}</style>

      <h1>Edit Blog Post</h1>

      {error && <p className="form-error">{error}</p>}

      <form className="admin-form" onSubmit={handleSubmit}>
        <div className="field">
          <label>Title</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>

        <div className="field">
          <label>Tag / Category</label>
          <input type="text" value={tag} onChange={(e) => setTag(e.target.value)} />
        </div>

        <div className="field">
          <label>Space</label>
          <select value={space} onChange={(e) => setSpace(e.target.value)}>
            {spaceOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        <div className="field">
          <label>Cover Image (leave as-is to keep current image)</label>
          <input type="file" accept="image/*" onChange={handleImageChange} />
          {imagePreview && <img src={imagePreview} alt="preview" className="img-preview" />}
        </div>

        <div className="field">
          <label>Content</label>
          <textarea value={content} onChange={(e) => setContent(e.target.value)} />
        </div>

        <button type="submit" className="submit-btn" disabled={saving}>
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
}

export default AdminEditBlog;

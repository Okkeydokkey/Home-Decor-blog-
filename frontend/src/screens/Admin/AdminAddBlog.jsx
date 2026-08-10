import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getCategories } from "../../services/categoryService";

import { createBlogPost } from "../../services/blogService";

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

function AdminAddBlog() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [tag, setTag] = useState("");
  const [space, setSpace] = useState("");
  const [content, setContent] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [categories, setCategories] = useState([]);

  function handleImageChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  }

useEffect(() => {
  getCategories().then(setCategories).catch(() => {});
}, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!title.trim() || !content.trim() || !imageFile) {
      setError("Title, image, and content are required.");
      return;
    }

    setSaving(true);

    try {
      const formData = new FormData();
      formData.append("title", title.trim());
      formData.append("tag", tag.trim() || "Journal");
      formData.append("space", space);
      formData.append("content", content);
      formData.append("image", imageFile);

      await createBlogPost(formData);
      navigate("/blog");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
    <style>{`
  @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,500&family=Work+Sans:wght@400;500;600&family=DM+Mono:wght@400;500&display=swap');

  .admin-content h1{
    font-family:'Fraunces', serif;
    color:#241C15;
    font-size:2rem;
    margin-bottom:2rem;
    position:relative;
    padding-bottom:1rem;
  }
  .admin-content h1::after{
    content:"";
    position:absolute;
    left:0; bottom:0;
    width:48px; height:2px;
    background:#C9A15C;
  }

  .admin-form{
    background:#fff;
    border-top:3px solid #C9A15C;
    border-radius:4px;
    padding:2.4rem 2.6rem;
    max-width:640px;
    box-shadow: 0 16px 40px -20px rgba(36,28,21,0.18);
  }

  .admin-form label{
    font-family:'DM Mono', monospace;
    font-size:0.72rem;
    letter-spacing:0.1em;
    text-transform:uppercase;
    font-weight:500;
    color:#8C6B3A;
    display:block;
    margin-bottom:.55rem;
  }

  .admin-form .field{ margin-bottom:1.7rem; max-width:none; }
  .field-row{ display:flex; gap:1.4rem; }
  .field-row .field{ flex:1; }

  .admin-form input[type="text"],
  .admin-form input[type="number"],
  .admin-form textarea,
  .admin-form select{
    width:100%;
    padding:.8rem 1rem;
    border:1px solid rgba(36,28,21,0.14);
    border-radius:4px;
    font-family:'Work Sans', sans-serif;
    font-size:0.92rem;
    color:#241C15;
    background:#FCFAF6;
    transition: all 0.2s ease;
    box-sizing:border-box;
  }
  .admin-form input[type="text"]:hover,
  .admin-form input[type="number"]:hover,
  .admin-form textarea:hover,
  .admin-form select:hover{
    border-color: rgba(36,28,21,0.28);
  }
  .admin-form input[type="text"]:focus,
  .admin-form input[type="number"]:focus,
  .admin-form textarea:focus,
  .admin-form select:focus{
    outline:none;
    border-color:#C9A15C;
    background:#fff;
    box-shadow: 0 0 0 3px rgba(201,161,92,0.15);
  }

  .admin-form select{
    appearance:none;
    -webkit-appearance:none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath fill='%238C6B3A' d='M1 1l5 5 5-5'/%3E%3C/svg%3E");
    background-repeat:no-repeat;
    background-position: right 1rem center;
    padding-right:2.4rem;
  }

  .admin-form textarea{ min-height:190px; resize:vertical; line-height:1.6; }

  .admin-form .hint{
    font-family:'Work Sans', sans-serif;
    font-size:0.78rem;
    color:#a89986;
    margin-top:.5rem;
  }

  /* Custom file input */
  .admin-form input[type="file"]{
    font-family:'Work Sans', sans-serif;
    font-size:0.85rem;
  }
  .admin-form input[type="file"]::file-selector-button{
    font-family:'Work Sans', sans-serif;
    font-size:0.82rem;
    font-weight:600;
    color:#6B2737;
    background:#fff;
    border:1px solid #6B2737;
    border-radius:4px;
    padding:.55rem 1.1rem;
    margin-right:1rem;
    cursor:pointer;
    transition: all 0.2s ease;
  }
  .admin-form input[type="file"]::file-selector-button:hover{
    background:#6B2737;
    color:#fff;
  }

  .img-preview{
    width:220px; height:150px; object-fit:cover;
    border-radius:6px; margin-top:1rem;
    box-shadow: 0 10px 24px -12px rgba(36,28,21,0.3);
    display:block;
  }

  .submit-btn{
    background:#6B2737;
    color:#fff;
    border:none;
    padding:.85rem 2rem;
    border-radius:4px;
    font-weight:600;
    font-size:0.9rem;
    letter-spacing:0.02em;
    cursor:pointer;
    transition: all 0.25s ease;
    margin-top:.6rem;
  }
  .submit-btn:hover:not(:disabled){
    background:#8a3448;
    transform:translateY(-2px);
    box-shadow: 0 12px 26px -10px rgba(107,39,55,0.5);
  }
  .submit-btn:disabled{ opacity:0.55; cursor:not-allowed; }

  .form-error{
    background:#FBEAEA;
    color:#B3261E;
    padding:.75rem 1rem;
    border-radius:4px;
    border-left:3px solid #B3261E;
    font-size:0.85rem;
    margin-bottom:1.4rem;
    max-width:640px;
    font-family:'Work Sans', sans-serif;
  }
`}</style>

      <h1>Add New Blog Post</h1>

      {error && <p className="form-error">{error}</p>}

      <form className="admin-form" onSubmit={handleSubmit}>
        <div className="field">
          <label>Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Styling a Small Entryway"
          />
        </div>

<div className="field">
  <label>Category</label>
  <select value={tag} onChange={(e) => setTag(e.target.value)}>
    <option value="">Select a category</option>
    {categories.map((cat) => (
      <option key={cat._id} value={cat.name}>{cat.name}</option>
    ))}
  </select>
</div>

        <div className="field">
          <label>Space (optional — for the Spaces page filter)</label>
          <select value={space} onChange={(e) => setSpace(e.target.value)}>
            {spaceOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        <div className="field">
          <label>Cover Image</label>
          <input type="file" accept="image/*" onChange={handleImageChange} />
          {imagePreview && <img src={imagePreview} alt="preview" className="img-preview" />}
        </div>

        <div className="field">
          <label>Content</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your post here. Leave a blank line between paragraphs."
          />
          <p className="hint">Each paragraph should be separated by a blank line.</p>
        </div>

        <button type="submit" className="submit-btn" disabled={saving}>
          {saving ? "Saving..." : "Publish Post"}
        </button>
      </form>
    </div>
  );
}

export default AdminAddBlog;

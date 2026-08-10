import React, { useEffect, useState } from "react";
import { getCategories, createCategory, deleteCategory } from "../../services/categoryService";

function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [newName, setNewName] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    loadCategories();
  }, []);

  function loadCategories() {
    setLoading(true);
    getCategories()
      .then((data) => setCategories(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  async function handleAdd(e) {
    e.preventDefault();
    setError("");
    if (!newName.trim()) return;

    setSaving(true);
    try {
      const category = await createCategory(newName.trim());
      setCategories((prev) => [...prev, category].sort((a, b) => a.name.localeCompare(b.name)));
      setNewName("");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id, name) {
    if (!window.confirm(`Delete category "${name}"?`)) return;
    try {
      await deleteCategory(id);
      setCategories((prev) => prev.filter((c) => c._id !== id));
    } catch (err) {
      setError(err.message);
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
    margin-bottom:0.4rem;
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
  .admin-content p.sub{
    color:#8a7a68;
    margin-bottom:2.2rem;
    font-family:'Work Sans', sans-serif;
    font-size:0.92rem;
  }

  .add-cat-form{
    display:flex;
    gap:.8rem;
    max-width:460px;
    margin-bottom:2.4rem;
    background:#fff;
    padding:1rem;
    border-radius:6px;
    border-top:3px solid #C9A15C;
    box-shadow: 0 12px 30px -18px rgba(36,28,21,0.16);
  }
  .add-cat-form input{
    flex:1;
    padding:.65rem .9rem;
    border:1px solid rgba(36,28,21,0.14);
    border-radius:4px;
    font-family:'Work Sans', sans-serif;
    font-size:0.9rem;
    background:#FCFAF6;
    transition: all 0.2s ease;
  }
  .add-cat-form input:focus{
    outline:none;
    border-color:#C9A15C;
    background:#fff;
    box-shadow: 0 0 0 3px rgba(201,161,92,0.15);
  }
  .add-cat-form button{
    background:#6B2737;
    color:#fff;
    border:none;
    padding:.65rem 1.4rem;
    border-radius:4px;
    font-weight:600;
    font-size:0.88rem;
    cursor:pointer;
    transition: all 0.25s ease;
  }
  .add-cat-form button:hover:not(:disabled){
    background:#8a3448;
    transform:translateY(-1px);
    box-shadow: 0 10px 20px -10px rgba(107,39,55,0.5);
  }
  .add-cat-form button:disabled{ opacity:0.6; cursor:not-allowed; }

  .cat-list{ list-style:none; padding:0; max-width:460px; }
  .cat-list li{
    display:flex;
    align-items:center;
    justify-content:space-between;
    padding:.9rem 1.3rem;
    background:#fff;
    border-radius:6px;
    margin-bottom:.6rem;
    font-family:'Work Sans', sans-serif;
    font-size:0.92rem;
    color:#241C15;
    box-shadow: 0 4px 16px -10px rgba(36,28,21,0.14);
    border-left:3px solid transparent;
    transition: all 0.2s ease;
  }
  .cat-list li:hover{
    border-left-color:#C9A15C;
    box-shadow: 0 10px 24px -12px rgba(36,28,21,0.2);
    transform: translateX(2px);
  }
  .cat-list li::before{
    content:"";
    width:6px; height:6px;
    border-radius:50%;
    background:#C9A15C;
    display:inline-block;
    margin-right:.8rem;
  }
  .cat-list li span.cat-name{
    display:flex;
    align-items:center;
    flex:1;
  }
  .cat-list button{
    background:none;
    border:1px solid #B3261E;
    color:#B3261E;
    font-size:0.74rem;
    font-weight:600;
    cursor:pointer;
    padding:.3rem .8rem;
    border-radius:20px;
    transition: all 0.2s ease;
  }
  .cat-list button:hover{
    background:#B3261E;
    color:#fff;
  }

  .form-error{
    background:#FBEAEA; color:#B3261E; padding:.7rem 1rem; border-radius:4px;
    border-left:3px solid #B3261E; font-size:0.85rem; margin-bottom:1.2rem;
    max-width:460px; font-family:'Work Sans', sans-serif;
  }
  .loading-state, .empty-state{ font-family:'Work Sans', sans-serif; color:#8a7a68; }
`}</style>

      <h1>Categories</h1>
      <p className="sub">Manage the categories available when adding a blog post.</p>

      {error && <p className="form-error">{error}</p>}

      <form className="add-cat-form" onSubmit={handleAdd}>
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="e.g. Fall, Wedding, Rentals..."
        />
        <button type="submit" disabled={saving}>{saving ? "Adding..." : "Add"}</button>
      </form>

      {loading ? (
        <p className="loading-state">Loading categories…</p>
      ) : categories.length === 0 ? (
        <p className="empty-state">No categories yet.</p>
      ) : (
        <ul className="cat-list">
          {categories.map((cat) => (
            <li key={cat._id}>
  <span className="cat-name">{cat.name}</span>
  <button onClick={() => handleDelete(cat._id, cat.name)}>Delete</button>
</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default AdminCategories;
import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";

import { getProductById, updateProduct } from "../../services/productService";

const roomOptions = [
  { label: "Select a room", value: "" },
  { label: "Living Room", value: "living-room" },
  { label: "Bedroom", value: "bedroom" },
  { label: "Kitchen", value: "kitchen" },
  { label: "Dining Room", value: "dining-room" },
  { label: "Balcony", value: "balcony" },
  { label: "Lawn", value: "lawn" },
  { label: "Terrace", value: "terrace" },
];

function AdminEditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [room, setRoom] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getProductById(id).then((product) => {
      if (!product) {
        setNotFound(true);
        setLoading(false);
        return;
      }
      setName(product.name);
      setPrice(product.price);
      setStock(product.stock);
      setRoom(product.room);
      setDescription(product.description);
      setImagePreview(product.image);
      setLoading(false);
    });
  }, [id]);

  function handleImageChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!name.trim() || !price || !room || !description.trim()) {
      setError("All fields are required.");
      return;
    }

    setSaving(true);

    try {
      const formData = new FormData();
      formData.append("name", name.trim());
      formData.append("price", price);
      formData.append("room", room);
      formData.append("description", description.trim());
      formData.append("stock", stock);
      if (imageFile) formData.append("image", imageFile);

      await updateProduct(id, formData);
      navigate("/admin/manage-products");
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
        <h1>Product not found</h1>
        <Link to="/admin/manage-products">← Back to Manage Products</Link>
      </div>
    );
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

      <h1>Edit Product</h1>

      {error && <p className="form-error">{error}</p>}

      <form className="admin-form" onSubmit={handleSubmit}>
        <div className="field">
          <label>Product Name</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
        </div>

        <div className="field-row">
          <div className="field">
            <label>Price (Rs.)</label>
            <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} />
          </div>
          <div className="field">
            <label>Stock</label>
            <input type="number" value={stock} onChange={(e) => setStock(e.target.value)} />
          </div>
        </div>

        <div className="field">
          <label>Room / Category</label>
          <select value={room} onChange={(e) => setRoom(e.target.value)}>
            {roomOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        <div className="field">
          <label>Product Image (leave as-is to keep current image)</label>
          <input type="file" accept="image/*" onChange={handleImageChange} />
          {imagePreview && <img src={imagePreview} alt="preview" className="img-preview" />}
        </div>

        <div className="field">
          <label>Description</label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>

        <button type="submit" className="submit-btn" disabled={saving}>
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
}

export default AdminEditProduct;

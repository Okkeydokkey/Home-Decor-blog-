import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

function AdminSignup() {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
const [showPassword, setShowPassword] = useState(false);
const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (password.length < 6) {
      setError("Password should be at least 6 characters.");
      return;
    }

    try {
      await signup({ name, email, password });
      navigate("/admin");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="auth-page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,500&family=Work+Sans:wght@400;500;600&family=DM+Mono:wght@400;500&display=swap');

        :root{
          --cream:#F8F1E7;
          --ink:#241C15;
          --gold:#A9752E;
          --wine:#6B2737;
          --line: rgba(36,28,21,0.12);
        }

        .auth-page{
          min-height:100vh;
          background:var(--cream);
          display:flex;
          align-items:center;
          justify-content:center;
          padding:2rem;
        }
        .auth-card{
          background:#fff;
          border:1px solid var(--line);
          border-radius:10px;
          padding:2.5rem;
          width:100%;
          max-width:400px;
          box-shadow:0 20px 40px -20px rgba(36,28,21,0.15);
        }
        .auth-eyebrow{
          font-family:'DM Mono', monospace;
          font-size:0.7rem;
          letter-spacing:0.16em;
          text-transform:uppercase;
          color:var(--wine);
          margin-bottom:.4rem;
        }
        .auth-card h1{
          font-family:'Fraunces', serif;
          color:var(--ink);
          font-size:1.7rem;
          margin-bottom:1.6rem;
        }
        .auth-card label{
          font-family:'Work Sans', sans-serif;
          font-size:0.85rem;
          font-weight:600;
          color:var(--ink);
          display:block;
          margin-bottom:.4rem;
        }
        .auth-card .field{ margin-bottom:1.2rem; }
        .auth-card input{
          width:100%;
          padding:.65rem .8rem;
          border:1px solid var(--line);
          border-radius:6px;
          font-family:'Work Sans', sans-serif;
          font-size:0.9rem;
        }
        .auth-submit{
          width:100%;
          background:var(--wine);
          color:#fff;
          border:none;
          padding:.75rem;
          border-radius:6px;
          font-weight:600;
          cursor:pointer;
          font-family:'Work Sans', sans-serif;
        }
        .auth-submit:hover{ background:var(--gold); }
        .auth-error{
          background:#FBEAEA;
          color:#B3261E;
          padding:.6rem .8rem;
          border-radius:6px;
          font-size:0.85rem;
          margin-bottom:1.2rem;
          font-family:'Work Sans', sans-serif;
        }
        .auth-switch{
          text-align:center;
          margin-top:1.4rem;
          font-family:'Work Sans', sans-serif;
          font-size:0.88rem;
          color:#6b5f4f;
        }
          .password-wrap{ position:relative; }
.password-wrap input{ padding-right:2.6rem !important; }
.eye-btn{
  position:absolute;
  right:.7rem;
  top:50%;
  transform:translateY(-50%);
  background:none;
  border:none;
  color:#8a7a68;
  cursor:pointer;
  display:flex;
  padding:2px;
}
.eye-btn:hover{ color:#6B2737; }

        .auth-switch a{ color:var(--wine); font-weight:600; text-decoration:underline; }
      `}</style>

      <div className="auth-card">
        <p className="auth-eyebrow">Faiza Admin</p>
        <h1>Create account</h1>

        {error && <p className="auth-error">{error}</p>}

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label>Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              required
            />
          </div>
          <div className="field">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>
         <div className="field">
  <label>Password</label>
  <div className="password-wrap">
    <input
      type={showPassword ? "text" : "password"}
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      placeholder="At least 6 characters"
      required
    />
    <button
      type="button"
      className="eye-btn"
      onClick={() => setShowPassword(!showPassword)}
      aria-label={showPassword ? "Hide password" : "Show password"}
    >
      {showPassword ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-5.5 0-9.5-4-11-8 1.09-2.55 2.93-4.78 5.16-6.36" />
          <path d="M9.9 4.24A10.94 10.94 0 0 1 12 4c5.5 0 9.5 4 11 8-.52 1.22-1.24 2.42-2.13 3.5" />
          <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
          <line x1="2" y1="2" x2="22" y2="22" />
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      )}
    </button>
  </div>
</div>
         <div className="field">
  <label>Confirm Password</label>
  <div className="password-wrap">
    <input
      type={showConfirmPassword ? "text" : "password"}
      value={confirmPassword}
      onChange={(e) => setConfirmPassword(e.target.value)}
      placeholder="••••••••"
      required
    />
    <button
      type="button"
      className="eye-btn"
      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
      aria-label={showConfirmPassword ? "Hide password" : "Show password"}
    >
      {showConfirmPassword ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-5.5 0-9.5-4-11-8 1.09-2.55 2.93-4.78 5.16-6.36" />
          <path d="M9.9 4.24A10.94 10.94 0 0 1 12 4c5.5 0 9.5 4 11 8-.52 1.22-1.24 2.42-2.13 3.5" />
          <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
          <line x1="2" y1="2" x2="22" y2="22" />
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      )}
    </button>
  </div>
</div>
          <button type="submit" className="auth-submit">Sign Up</button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/admin/login">Log in</Link>
        </p>
      </div>
    </div>
  );
}

export default AdminSignup;

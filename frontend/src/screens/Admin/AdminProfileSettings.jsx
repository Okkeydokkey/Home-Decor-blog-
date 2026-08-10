import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { changePassword } from "../../services/authService";

function AdminProfileSettings() {
  const { currentUser } = useAuth();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
const [showNew, setShowNew] = useState(false);
const [showConfirm, setShowConfirm] = useState(false);
  const [success, setSuccess] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (newPassword !== confirmPassword) {
      setError("New passwords do not match.");
      return;
    }

    setSaving(true);
    try {
      await changePassword({ currentPassword, newPassword });
      setSuccess("Password updated successfully.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="profile-settings-page">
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
  .admin-content p.sub{ color:#8a7a68; margin-bottom:2.4rem; font-family:'Work Sans', sans-serif; font-size:0.92rem; }

  .email-card{
    background:#fff;
    border-radius:6px;
    border-top:3px solid #C9A15C;
    padding:1.3rem 1.6rem;
    max-width:400px;
    margin-bottom:2.6rem;
    box-shadow: 0 12px 30px -18px rgba(36,28,21,0.16);
  }
  .email-card .email-label{
    font-family:'DM Mono', monospace;
    font-size:0.68rem;
    letter-spacing:0.14em;
    text-transform:uppercase;
    color:#A9752E;
    margin-bottom:.4rem;
    display:block;
  }
  .email-card .email-value{
    font-family:'Fraunces', serif;
    font-size:1.1rem;
    color:#241C15;
  }

  .password-section-title{
    font-family:'Fraunces', serif;
    font-size:1.15rem;
    color:#241C15;
    margin-bottom:1.4rem;
  }


  .profile-settings-page form{
    background:#fff;
    padding:2rem 2.2rem 2.2rem;
    border-radius:6px;
    border-top:3px solid #C9A15C;
    box-shadow: 0 16px 40px -20px rgba(36,28,21,0.18);
    max-width:420px;
  }

  .profile-settings-page label{
    font-family:'DM Mono', monospace;
    font-size:0.72rem;
    letter-spacing:0.1em;
    text-transform:uppercase;
    font-weight:500;
    color:#8C6B3A;
    display:block;
    margin-bottom:.5rem;
  }

  .profile-settings-page .field{ margin-bottom:1.5rem; max-width:none; }

  .profile-settings-page input{
    width:100%;
    padding:.75rem .9rem;
    border:1px solid rgba(36,28,21,0.14);
    border-radius:4px;
    font-family:'Work Sans', sans-serif;
    font-size:0.9rem;
    background:#FCFAF6;
    transition: all 0.2s ease;
    box-sizing:border-box;
  }
  .profile-settings-page input:focus{
    outline:none;
    border-color:#C9A15C;
    background:#fff;
    box-shadow: 0 0 0 3px rgba(201,161,92,0.15);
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

  .submit-btn{
    background:#6B2737; color:#fff; border:none; padding:.8rem 1.8rem;
    border-radius:4px; font-weight:600; font-size:0.88rem; cursor:pointer;
    transition: all 0.25s ease; margin-top:.4rem;
  }
  .submit-btn:hover:not(:disabled){
    background:#8a3448;
    transform:translateY(-2px);
    box-shadow: 0 12px 26px -10px rgba(107,39,55,0.5);
  }
  .submit-btn:disabled{ opacity:0.55; cursor:not-allowed; }

  .form-error{
    background:#FBEAEA; color:#B3261E; padding:.75rem 1rem; border-radius:4px;
    border-left:3px solid #B3261E; font-size:0.85rem; margin-bottom:1.2rem;
    max-width:420px; font-family:'Work Sans', sans-serif;
  }
  .form-success{
    background:#E9F3EA; color:#2F6B3A; padding:.75rem 1rem; border-radius:4px;
    border-left:3px solid #2F6B3A; font-size:0.85rem; margin-bottom:1.2rem;
    max-width:420px; font-family:'Work Sans', sans-serif;
  }
`}</style>

      <h1>Profile Settings</h1>
      <p className="sub">Update your admin password.</p>

      <div className="email-card">
        <span className="email-label">Account Email</span>
        <span className="email-value">{currentUser?.email}</span>
      </div>

      {error && <p className="form-error">{error}</p>}
      {success && <p className="form-success">{success}</p>}

      <p className="password-section-title">Change Password</p>

      <form onSubmit={handleSubmit}>
       <div className="field">
  <label>Current Password</label>
  <div className="password-wrap">
    <input
      type={showCurrent ? "text" : "password"}
      value={currentPassword}
      onChange={(e) => setCurrentPassword(e.target.value)}
      required
    />
    <button
      type="button"
      className="eye-btn"
      onClick={() => setShowCurrent(!showCurrent)}
      aria-label={showCurrent ? "Hide password" : "Show password"}
    >
      {showCurrent ? (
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
  <label>New Password</label>
  <div className="password-wrap">
    <input
      type={showNew ? "text" : "password"}
      value={newPassword}
      onChange={(e) => setNewPassword(e.target.value)}
      required
    />
    <button
      type="button"
      className="eye-btn"
      onClick={() => setShowNew(!showNew)}
      aria-label={showNew ? "Hide password" : "Show password"}
    >
      {showNew ? (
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
  <label>Confirm New Password</label>
  <div className="password-wrap">
    <input
      type={showConfirm ? "text" : "password"}
      value={confirmPassword}
      onChange={(e) => setConfirmPassword(e.target.value)}
      required
    />
    <button
      type="button"
      className="eye-btn"
      onClick={() => setShowConfirm(!showConfirm)}
      aria-label={showConfirm ? "Hide password" : "Show password"}
    >
      {showConfirm ? (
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
        <button type="submit" className="submit-btn" disabled={saving}>
          {saving ? "Saving..." : "Update Password"}
        </button>
      </form>
    </div>
  );
}

export default AdminProfileSettings;
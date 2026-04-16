// for specific Login and password tab inside profile module

import React, { useState } from "react";
import "./LoginPassword.css";

const LoginPassword = () => {
  const [form, setForm] = useState({
    username: "Mr.Ankit Mishra",
    email: "ankit@tredplus.com",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newErrors = {};

    if (!form.currentPassword)
      newErrors.currentPassword = "Current password required";

    if (form.newPassword.length < 6)
      newErrors.newPassword = "Minimum 6 characters required";

    if (form.newPassword !== form.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (validate()) {
      console.log("Password Updated", form);
      alert("Password updated successfully!");
    }
  };

  const handleDiscard = () => {
    setForm({
      ...form,
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
    setErrors({});
  };

  const [isChangingPassword, setIsChangingPassword] = useState(false);

  return (
    <div className="login-card">
      <h3>Login & Password</h3>
<div className="form-row single-column">

  <div className="form-group username-group">
    <label>Username</label>
    <input
      type="text"
      value={form.username}
      disabled
    />
  </div>

  <div className="form-group">
    <label>Mail Id</label>
    <div className="email-input-wrapper">
      <input
        type="email"
        value={form.email}
        disabled
      />
      <button className="btn-small">Change Email</button>
    </div>
  </div>

</div>

<div className="form-row password-row">
  <div className="form-group full-width">
    <label>Current Password</label>

    <div className="password-with-btn">
      <input
        type={showPassword.current ? "text" : "password"}
        name="currentPassword"
        value={form.currentPassword}
        onChange={handleChange}
      />

      {!isChangingPassword && (
        <button
          type="button"
          className="btn-change-password"
          onClick={() => setIsChangingPassword(true)}
        >
          Change Password
        </button>
      )}
    </div>

    {errors.currentPassword && (
      <span className="error">{errors.currentPassword}</span>
    )}
  </div>

  {isChangingPassword && (
    <>
      <div className="form-group">
        <label>New Password</label>
        <input
          type="password"
          name="newPassword"
          value={form.newPassword}
          onChange={handleChange}
        />
        {errors.newPassword && (
          <span className="error">{errors.newPassword}</span>
        )}
      </div>

      <div className="form-group">
        <label>Confirm New Password</label>
        <input
          type="password"
          name="confirmPassword"
          value={form.confirmPassword}
          onChange={handleChange}
        />
        {errors.confirmPassword && (
          <span className="error">{errors.confirmPassword}</span>
        )}
      </div>
    </>
  )}
</div>

      <div className="action-row">
        <button className="btn-discard" onClick={handleDiscard}>
          Discard Changes
        </button>
        <button className="btn-save" onClick={handleSave}>
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default LoginPassword;
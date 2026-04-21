import React, { useState } from "react";
import "./LoginPassword.css";
import UserIcon from "../../assets/images/user.png";
import MailIcon from "../../assets/images/mail.png";
import LockIcon from "../../assets/images/lock.png";
import EyeIcon from "../../assets/images/eyeopen_icon.png";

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
    if (!form.currentPassword) newErrors.currentPassword = "Current password required";
    if (form.newPassword.length < 6) newErrors.newPassword = "Minimum 6 characters required";
    if (form.newPassword !== form.confirmPassword) newErrors.confirmPassword = "Passwords do not match";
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
    setForm({ ...form, currentPassword: "", newPassword: "", confirmPassword: "" });
    setErrors({});
  };

  const [isChangingPassword, setIsChangingPassword] = useState(false);

  return (
    <div className="lp-card">
      <h3>Login & Password</h3>

      <div className="lp-form-row lp-single-column">
        <div className="lp-form-group lp-username-group">
          <label>Username</label>
          <div className="input-with-icon">
            <img src={UserIcon} alt="" className="lp-icon" />
            <input type="text" value={form.username} disabled />
          </div>
        </div>

        <div className="lp-form-group">
          <label>Mail Id</label>
          <div className="lp-email-wrapper">
            <img src={MailIcon} alt="" className="lp-icon" />
            <input type="email" value={form.email} disabled />
            <button className="lp-btn-small">Change Email</button>
          </div>
        </div>
      </div>

      <div className="lp-form-row lp-password-row">
        <div className="lp-form-group lp-full-width">
          <label>Current Password</label>
          <div className="lp-password-with-btn">
            <div className="input-with-icon" style={{ flex: 1 }}>
              <img src={LockIcon} alt="" className="lp-icon" />
              <input
                type={showPassword.current ? "text" : "password"}
                name="currentPassword"
                value={form.currentPassword}
                onChange={handleChange}
              />
              <img
                src={EyeIcon}
                alt="show"
                className="lp-eye-icon"
                onClick={() => setShowPassword(prev => ({ ...prev, current: !prev.current }))}
              />
            </div>
            {!isChangingPassword && (
              <button type="button" className="lp-btn-change-password" onClick={() => setIsChangingPassword(true)}>
                <img src={LockIcon} alt="" style={{ width: '14px', height: '14px', filter: 'brightness(0) invert(1)', opacity: 0.8 }} />
                Change Password
              </button>
            )}
          </div>
          {errors.currentPassword && <span className="lp-error">{errors.currentPassword}</span>}
        </div>

        {isChangingPassword && (
          <>
            <div className="lp-form-group">
              <label>New Password</label>
              <div className="input-with-icon">
                <img src={LockIcon} alt="" className="lp-icon" />
                <input
                  type={showPassword.new ? "text" : "password"}
                  name="newPassword"
                  value={form.newPassword}
                  onChange={handleChange}
                />
                <img
                  src={EyeIcon}
                  alt="show"
                  className="lp-eye-icon"
                  onClick={() => setShowPassword(prev => ({ ...prev, new: !prev.new }))}
                />
              </div>
              {errors.newPassword && <span className="lp-error">{errors.newPassword}</span>}
            </div>

            <div className="lp-form-group">
              <label>Confirm New Password</label>
              <div className="input-with-icon">
                <img src={LockIcon} alt="" className="lp-icon" />
                <input
                  type={showPassword.confirm ? "text" : "password"}
                  name="confirmPassword"
                  value={form.confirmPassword}
                  onChange={handleChange}
                />
                <img
                  src={EyeIcon}
                  alt="show"
                  className="lp-eye-icon"
                  onClick={() => setShowPassword(prev => ({ ...prev, confirm: !prev.confirm }))}
                />
              </div>
              {errors.confirmPassword && <span className="lp-error">{errors.confirmPassword}</span>}
            </div>
          </>
        )}
      </div>

      <div className="lp-action-row">
        <button className="lp-btn-discard" onClick={handleDiscard}>Discard Changes</button>
        <button className="lp-btn-save" onClick={handleSave}>Save Changes</button>
      </div>
    </div>
  );
};

export default LoginPassword;
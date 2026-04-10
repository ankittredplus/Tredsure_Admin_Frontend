import { useState } from "react";
import AuthLogo from '../../../assets/images/auth_logo.png';
import lockIcon from "../../../assets/images/lock_icon.png";
import eyeOpenIcon from "../../../assets/images/eyeopen_icon.png";
import eyeCloseIcon from "../../../assets/images/eyeclose_icon.png";
import ResetUnder from "../../../assets/images/reset_under.png";

const ResetPassword = () => {

    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [errors, setErrors] = useState({});
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const validate = () => {
        let newErrors = {};

        if (!newPassword) {
            newErrors.newPassword = "Password is required";
        } else if (newPassword.length < 6) {
            newErrors.newPassword = "Password must be at least 6 characters";
        }

        if (!confirmPassword) {
            newErrors.confirmPassword = "Please confirm your password";
        } else if (newPassword !== confirmPassword) {
            newErrors.confirmPassword = "Passwords do not match";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    const handleSubmit = () => {
        if (!validate()) return;
        // api integration
    };
    return (
        <div className="main-bg">
            <div className="auth-logo">
                <img src={AuthLogo} alt="auth-logo" />
            </div>
            <h1 className="login-title">Reset Password</h1>
            <p className="login-subtitle">Enter New Password</p>
            <div className="login-container">
                <div className="login-card">
                <div className="login-form">
                    {/* New Password */}
                    <div className="input-group">
                        <label>New Password</label>
                        <div className="input-box">
                            <img src={lockIcon} alt="lock" className="input-icon" />
                            <input
                                type={showNewPassword ? "text" : "password"}
                                placeholder="Enter Your Password"
                                value={newPassword}
                                onChange={(e) => {
                                    setNewPassword(e.target.value);
                                    setErrors((prev) => ({ ...prev, newPassword: "" }));
                                }}
                            />
                            <img
                                src={showNewPassword ? eyeOpenIcon : eyeCloseIcon}
                                alt="view"
                                className="input-icon-right"
                                onClick={() => setShowNewPassword(!showNewPassword)}
                            />
                        </div>
                            {errors.newPassword && (
                                <p style={{ color: "red", marginTop: "6px" }}>
                                    {errors.newPassword}
                                </p>
                            )}                        
                    </div>

                    {/* Confirm Password */}
                    <div className="input-group">
                        <label>Re-Enter New Password</label>
                        <div className="input-box">
                            <img src={lockIcon} alt="lock" className="input-icon" />
                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                placeholder="Enter Your Password Again"
                                value={confirmPassword}
                                onChange={(e) => {
                                    setConfirmPassword(e.target.value);
                                    setErrors((prev) => ({ ...prev, confirmPassword: "" }));
                                }}
                            />
                            <img
                                src={showConfirmPassword ? eyeOpenIcon : eyeCloseIcon}
                                alt="view"
                                className="input-icon-right"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            />
                        </div>
                            {errors.confirmPassword && (
                                <p style={{ color: "red", marginTop: "6px" }}>
                                    {errors.confirmPassword}
                                </p>
                            )}                        
                    </div>

                        <button className="auth-btn" onClick={handleSubmit}>Submit</button>
                    </div>
                </div>
            </div>

            <div className="login-content">
                <img src={ResetUnder} alt="login" className="login" />
            </div>
        </div>
    );
};

export default ResetPassword;

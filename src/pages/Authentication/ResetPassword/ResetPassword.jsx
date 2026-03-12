import { useState } from "react";
import AuthLogo from '../../../assets/images/auth_logo.png';
import lockIcon from "../../../assets/images/lock_icon.png";
import eyeOpenIcon from "../../../assets/images/eyeopen_icon.png";
import eyeCloseIcon from "../../../assets/images/eyeclose_icon.png";
import ResetUnder from "../../../assets/images/reset_under.png";

const ResetPassword = () => {

    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    return (
        <div className="main-bg">
            <div className="auth-logo">
                <img src={AuthLogo} alt="auth-logo" />
            </div>
            <h1 className="login-title">Reset Password</h1>
            <p className="login-subtitle">Enter New Password</p>
            <div className="login-container">
                <div className="login-card">

                    {/* New Password */}
                    <div className="input-group">
                        <label>New Password</label>
                        <div className="input-box">
                            <img src={lockIcon} alt="lock" className="input-icon" />
                            <input
                                type={showNewPassword ? "text" : "password"}
                                placeholder="Enter Your Password"
                            />
                            <img
                                src={showNewPassword ? eyeOpenIcon : eyeCloseIcon}
                                alt="view"
                                className="input-icon-right"
                                onClick={() => setShowNewPassword(!showNewPassword)}
                            />
                        </div>
                    </div>

                    {/* Confirm Password */}
                    <div className="input-group">
                        <label>Re-Enter New Password</label>
                        <div className="input-box">
                            <img src={lockIcon} alt="lock" className="input-icon" />
                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                placeholder="Enter Your Password Again"
                            />
                            <img
                                src={showConfirmPassword ? eyeOpenIcon : eyeCloseIcon}
                                alt="view"
                                className="input-icon-right"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            />
                        </div>
                    </div>

                    <button className="auth-btn">Submit</button>
                </div>
            </div>

            <div className="login-content">
                <img src={ResetUnder} alt="login" className="login" />
            </div>
        </div>
    );
};

export default ResetPassword;

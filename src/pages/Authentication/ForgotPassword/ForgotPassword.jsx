import { useState } from "react";
import { Link } from "react-router-dom";
import AuthLogo from '../../../assets/images/auth_logo.png';
import emailIcon from "../../../assets/images/email_icon.png";
import ForgotUnder from "../../../assets/images/forgot_under.png";

const ForgotPassword = () => {
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const validateEmail = () => {
      if (!email) {
        setError("Email is required");
        return false;
      } else if (!/\S+@\S+\.\S+/.test(email)) {
        setError("Enter a valid email");
        return false;
      }
      setError("");
      return true;
    };
    const handleReset = () => {
      if (!validateEmail()) return;
      // आगे API call आएगा
    };
    return (
        <div className="main-bg">
            <div className="auth-logo">
                <img src={AuthLogo} alt="auth-logo" />
            </div>
            <h1 className="login-title">Forgot Password</h1>
            <p className="login-subtitle">Please enter the Email associated with your account</p>
            <div className="login-container">
                <div className="login-card">
                    <div className="login-form"> 
                    <div className="input-group">
                        <label>Email Address</label>
                        <div className="input-box">
                            <img src={emailIcon} alt="email" className="input-icon" />
                            <input
                              type="text"
                              placeholder="Enter Your Email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                    </div>
                    {error && <p style={{ color: "red", marginLeft: "20px", marginTop: "-30px"}}>{error}</p>}
                    <button className="auth-btn" onClick={handleReset} >Reset password</button>
                    <Link to="/">
                        <button className="auth-btn-cancel">Cancel</button>
                    </Link>
                </div>
                </div>
            </div>
            <div className="login-content">
                <img src={ForgotUnder} alt="login" className="login" />
            </div>
        </div>
    )
}

export default ForgotPassword

import { Link } from "react-router-dom";
import AuthLogo from '../../../assets/images/auth_logo.png';
import emailIcon from "../../../assets/images/email_icon.png";
import ForgotUnder from "../../../assets/images/forgot_under.png";

const ForgotPassword = () => {
    return (
        <div className="main-bg">
            <div className="auth-logo">
                <img src={AuthLogo} alt="auth-logo" />
            </div>
            <h1 className="login-title">Forgot Password</h1>
            <p className="login-subtitle">Please enter the Email associated with your account</p>
            <div className="login-container">
                <div className="login-card">
                    <div className="input-group">
                        <label>Email Address</label>
                        <div className="input-box">
                            <img src={emailIcon} alt="email" className="input-icon" />
                            <input type="text" placeholder="Enter Your Email" />
                        </div>
                    </div>

                    <button className="auth-btn">Forgot password</button>
                    <Link to="/">
                        <button className="auth-btn-cancel">Cancel</button>
                    </Link>

                </div>
            </div>
            <div className="login-content">
                <img src={ForgotUnder} alt="login" className="login" />
            </div>
        </div>
    )
}

export default ForgotPassword

import { useState, useContext, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../../../context/UserContext"; 
import AuthLogo from '../../../assets/images/auth_logo.png';
import emailIcon from "../../../assets/images/email_icon.png";
import lockIcon from "../../../assets/images/lock.png";
import eyeOpenIcon from "../../../assets/images/eyeopen_icon.png";
import eyeCloseIcon from "../../../assets/images/eyeclose_icon.png";
import LoginUnder from "../../../assets/images/login_under.png";
import { getDefaultRoute } from "../../../utils/permissionRoutes";

const Login = () => {
    const navigate = useNavigate();
    const { setCurrentUser } = useContext(UserContext);
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState({});
    const validate = () => {
        let newErrors = {};
        if (!email) {
            newErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = "Enter a valid email";
        }
        if (!password) {
            newErrors.password = "Password is required";
        } else if (password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    const handleLogin = () => {
        if (!validate()) return;

        const users = JSON.parse(localStorage.getItem("users")) || [];

        const foundUser = users.find(
            (u) => u.email === email && password === "123456" // temp same password
        );

        if (foundUser) {
            localStorage.setItem("currentUser", JSON.stringify(foundUser));
            setCurrentUser(foundUser);
            navigate(getDefaultRoute(foundUser.permissions, foundUser));
        } else {
            setErrors({ general: "Invalid email or password" });
        }
    };
    // //  Logged in user → cannot go back to login page, Always stays inside app 
    // useEffect(() => {
    //     const user = localStorage.getItem("currentUser");

    //     if (user) {
    //         const parsedUser = JSON.parse(user);
    //         navigate(getDefaultRoute(parsedUser.permissions, parsedUser), { replace: true });
    //     }
    // }, []);

    return (
        <div className="main-bg">
            <div className="auth-logo">
                <img src={AuthLogo} alt="auth-logo" />
            </div>
            <h1 className="login-title">Welcome to Tredsure</h1>
            <p className="login-subtitle">Login to your account</p>
            <div className="login-container">
                <div className="login-card">
                    <div className="login-form">
                    {errors.general && (
                        <p style={{ color: "red", marginBottom: "10px" }}>
                            {errors.general}
                        </p>
                    )}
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
                        {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
                    </div>
                    <div className="input-group">
                        <label>Password</label>
                        <div className="input-box">
                            <img src={lockIcon} alt="lock" className="input-icon" />
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter Your Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            <img
                                src={showPassword ? eyeOpenIcon : eyeCloseIcon}
                                alt="view"
                                className="input-icon-right"
                                onClick={() => setShowPassword(!showPassword)}
                            />
                        </div>
                        {errors.password && (
                            <p style={{ color: "red" }}>{errors.password}</p>
                        )}

                            <div className="forgot-wrapper">
                                <Link to="/forgot-password" className="forgot">
                                    Forgot password?
                                </Link>
                            </div>
                    </div>
                    <button className="auth-btn" onClick={handleLogin}>
                        Login
                    </button>
                </div>
            </div>
            <div className="login-content">
                <img src={LoginUnder} alt="login" className="login" />
            </div>
        </div>
        </div>
    );
};

export default Login;

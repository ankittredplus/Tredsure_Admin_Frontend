import { useEffect, useRef, useState } from "react";
import OtpUnder from "../../../assets/images/otp_under.png";
import AuthLogo from '../../../assets/images/auth_logo.png';

const OtpVerification = () => {
    const inputRefs = useRef([]);
    const [timeLeft, setTimeLeft] = useState(59);
    const [resendEnabled, setResendEnabled] = useState(false);


    // Handle typing
    const handleChange = (e, index) => {
        const value = e.target.value.replace(/[^0-9]/g, "");
        e.target.value = value;

        if (value && index < inputRefs.current.length - 1) {
            inputRefs.current[index + 1].focus();
        }
    };

    // Handle backspace
    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace" && !e.target.value && index > 0) {
            inputRefs.current[index - 1].focus();
        }
    };

    // Handle paste
    const handlePaste = (e) => {
        e.preventDefault();
        const paste = e.clipboardData.getData("text").replace(/[^0-9]/g, "");
        const digits = paste.split("");

        digits.forEach((digit, idx) => {
            if (inputRefs.current[idx]) {
                inputRefs.current[idx].value = digit;
            }
        });

        // Focus next empty box
        const nextEmpty = digits.length < inputRefs.current.length ? digits.length : inputRefs.current.length - 1;
        inputRefs.current[nextEmpty].focus();
    };

    // Countdown Timer
    useEffect(() => {
        if (timeLeft === 0) {
            setResendEnabled(true);
            return;
        }

        const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
        return () => clearTimeout(timer);
    }, [timeLeft]);

    // Resend button handler
    const handleResend = () => {
        if (resendEnabled) {
            console.log("Resending OTP...");
            setTimeLeft(59);
            setResendEnabled(false);
        }
    };

    // Format timer (00:59)
    const formatTime = (seconds) => {
        const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
        const secs = String(seconds % 60).padStart(2, "0");
        return `${mins}:${secs}`;
    };

    return (
        <div className="main-bg">
            <div className="auth-logo">
                <img src={AuthLogo} alt="auth-logo" />
            </div>

            <h1 className="login-title">OTP Verification</h1>
            <p className="login-subtitle">We have sent an OTP to the registered Email</p>

            <div className="login-container">
                <div className="login-card">
                    <div className="login-form">
                    <div className="otp-input-container" onPaste={handlePaste}>
                        {[0, 1, 2, 3].map((_, index) => (
                            <input
                                key={index}
                                type="text"
                                maxLength="1"
                                className="otp-input"
                                ref={(el) => (inputRefs.current[index] = el)}
                                onChange={(e) => handleChange(e, index)}
                                onKeyDown={(e) => handleKeyDown(e, index)}
                            />
                        ))}
                    </div>

                    <button className="auth-btn">Submit</button>

                    <div className="forgot-otp">
                        <span className="forgot">{formatTime(timeLeft)}</span>
                        <span
                            className="forgot resend"
                            onClick={handleResend}
                            style={{
                                color: resendEnabled ? "#fff" : "#666",
                                cursor: resendEnabled ? "pointer" : "not-allowed",
                            }}
                        >
                            Didn’t get OTP? Resend
                        </span>
                    </div>
                    </div>
                </div>
            </div>

            <div className="login-content">
                <img src={OtpUnder} alt="otp-under" className="otp" />
            </div>
        </div>
    );
};

export default OtpVerification;

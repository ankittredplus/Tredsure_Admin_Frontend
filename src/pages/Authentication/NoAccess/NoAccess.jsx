const NoAccess = () => {
    return (
        <div style={{
            height: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "16px", // ✅ prevents overflow on small screens
            background: "linear-gradient(135deg, #0b0f1a, #020617)",
        }}>

            <div style={{
                width: "100%",
                maxWidth: "420px", 
                padding: "clamp(16px, 3vw, 28px)", 
                borderRadius: "14px",
                background: "linear-gradient(145deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
                border: "1px solid rgba(255,255,255,0.08)",
                backdropFilter: "blur(12px)",
                boxShadow: "0 0 21px rgba(15, 15, 15, 0.4)",
                textAlign: "center",
                color: "white"
            }}>

                {/* Title */}
                <h2 style={{
                    marginBottom: "8px",
                    fontWeight: "600",
                    fontSize: "clamp(24px, 2vw, 28px)"
                }}>
                    Access Restricted
                </h2>

                {/* Description */}
                <p style={{
                    opacity: 0.65,
                    fontSize: "clamp(18px, 1.8vw, 21px)",
                    lineHeight: "1.6",
                    marginBottom: "20px"
                }}>
                    You don’t have permission to access this page.
                    Please contact your Super Admin if you believe this is a mistake.
                </p>

            </div>
        </div>
    );
};

export default NoAccess;
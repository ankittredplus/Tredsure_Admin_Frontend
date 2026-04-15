import "./CustomToast.css";

const CustomToast = ({ message, type }) => {
    return (
        <div className={`toast-wrapper ${type}`}>
            <div className="toast-icon">
                {type === "error" ? "⚠️" : "✔️"}
            </div>
            <div className="toast-content">
                <p className="toast-title">
                    {type === "error" ? "Access Denied" : "Success"}
                </p>
                <p className="toast-message">{message}</p>
            </div>
        </div>
    );
};

export default CustomToast;
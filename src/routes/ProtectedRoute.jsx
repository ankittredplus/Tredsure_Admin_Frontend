import { Navigate, useNavigate, useLocation } from "react-router-dom";
import { useContext, useEffect } from "react";
import { toast } from "react-toastify";
import { UserContext } from "../context/UserContext";
import { hasPermission } from "../utils/hasPermission";
import CustomToast from "../components/common/CustomToast/CustomToast";

const ProtectedRoute = ({ module, subModule, children }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const { currentUser } = useContext(UserContext);
    // when user logout 
    if (!currentUser) {
        return <Navigate to="/" replace />;
    }
    // Super Admin bypass
    if (currentUser.designation === "Super Admin") {
        return children;
    }
    // Check permission
    const allowed = subModule
        ? hasPermission(currentUser, module, "view", subModule)
        : hasPermission(currentUser, module, "view");

    useEffect(() => {
        if (!allowed) {
            toast(
                <CustomToast message="You don’t have access" type="error" />,
                { toastId: "no-access" }
            );

            if (window.history.length > 1) {
                navigate(-1, { replace: true });
            } else {
                navigate("/dashboard", { replace: true });
            }
        }
    }, [allowed, navigate]);

    // IMPORTANT: block rendering
    if (!allowed) return null;

    return children;
};

export default ProtectedRoute;
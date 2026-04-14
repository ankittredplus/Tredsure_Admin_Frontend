import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { hasPermission } from "../utils/hasPermission";

const ProtectedRoute = ({ module, subModule, children }) => {
    const { currentUser } = useContext(UserContext);

    // Wait for user
    if (!currentUser) return <div>Loading...</div>;

    // Super Admin bypass
    if (currentUser.designation === "Super Admin") {
        return children;
    }

    // Check permission
    const allowed = subModule
        ? hasPermission(currentUser, module, "view", subModule)
        : hasPermission(currentUser, module, "view");

    if (!allowed) return <div>No Access</div>;

    return children;
};

export default ProtectedRoute;
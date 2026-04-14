export const hasPermission = (user, module, action = "view", subModule = null) => {
    if (user?.designation === "Super Admin") return true;
    if (!user || !user.permissions) return false;
    // Module level
    if (!subModule) {
        return user.permissions?.[module]?.[action] || false;
    }

    // Submodule level
    return user.permissions?.[module]?.[subModule]?.[action] || false;
};
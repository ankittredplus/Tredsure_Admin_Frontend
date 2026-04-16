// src/utils/permissionRoutes.js
import { SidebarData } from "../components/Sidebar/SidebarData";

export const buildModuleRoutes = () => {
    const routes = {};

    SidebarData.forEach((item) => {
        // 🔹 Simple module (no children)
        if (!item.children) {
            routes[item.module] = item.path;
        }

        // 🔹 Module with submodules
        else {
            routes[item.module] = {};

            item.children.forEach((child) => {
                routes[item.module][child.subModule] = child.path;
            });
        }
    });

    return routes;
};

export const getDefaultRoute = (permissions, user) => {
    // SUPER ADMIN BYPASS
    if (user?.designation === "Super Admin") {
        return "/dashboard"; // or any default you want
    }

    if (!permissions) return "/no-access";

    const moduleRoutes = buildModuleRoutes();

    for (let module in permissions) {
        const modulePerm = permissions[module];

        if (!modulePerm) continue;

        // 🔹 Module with submodules
        if (typeof moduleRoutes[module] === "object") {
            for (let sub in modulePerm) {
                const actions = modulePerm[sub];

                const hasAccess = Object.values(actions || {}).some(v => v === true);

                if (hasAccess && moduleRoutes[module]?.[sub]) {
                    return moduleRoutes[module][sub];
                }
            }
        }

        // 🔹 Simple module
        else {
            const hasAccess = Object.values(modulePerm || {}).some(v => v === true);

            if (hasAccess && moduleRoutes[module]) {
                return moduleRoutes[module];
            }
        }
    }

    return "/no-access";
};
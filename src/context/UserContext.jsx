import { createContext, useState, useEffect } from "react";
import { permissionsConfig } from "../config/permissionsConfig";
export const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(() => {
        const storedUser = localStorage.getItem("currentUser");
        return storedUser ? JSON.parse(storedUser) : null;
    });
    const getDefaultPermissions = () => {
        const initial = {};

        permissionsConfig.forEach((item) => {
            initial[item.name] = {};

            if (item.actions) {
                item.actions.forEach((action) => {
                    initial[item.name][action] = false;
                });
            }

            if (item.subModules) {
                item.subModules.forEach((sub) => {
                    initial[item.name][sub.name] = {};

                    sub.actions.forEach((action) => {
                        initial[item.name][sub.name][action] = false;
                    });
                });
            }
        });

        return initial;
    };
    const [users, setUsers] = useState(() => {
        const stored = localStorage.getItem("users");
        const parsed = stored ? JSON.parse(stored) : [];

        const hasSuperAdmin = parsed.some(
            (user) => user.designation === "Super Admin"
        );

        if (!hasSuperAdmin) {
            const superAdmin = {
                srNo: "01",
                name: "Ankit Mishra",
                email: "ceo@tredplus.com",
                mobile: "9498799259",
                designation: "Super Admin",
                permissions: getDefaultPermissions(),
            };

            const updatedUsers = [superAdmin, ...parsed];

            localStorage.setItem("users", JSON.stringify(updatedUsers));
            return updatedUsers;
        }

        return parsed;
    });
    const updateUserPermissions = (srNo, newPermissions) => {
        setUsers((prev) =>
            prev.map((user) =>
                user.srNo === srNo
                    ? { ...user, permissions: newPermissions }
                    : user
            )
        );
    };
    const updateUser = (updatedUser) => {
        setUsers((prev) =>
            prev.map((user) =>
                user.srNo === updatedUser.srNo ? updatedUser : user
            )
        );
    };
    const addUser = (user) => {
        setUsers((prev) => [
            ...prev,
            {
                srNo: (prev.length + 1).toString().padStart(2, "0"),
                ...user,
                permissions: getDefaultPermissions(),
            },
        ]);
    };
    const deleteUser = (srNo) => {
        setUsers((prev) => prev.filter((u) => u.srNo !== srNo));
    };
    useEffect(() => {
        localStorage.setItem("users", JSON.stringify(users));
    }, [users]);
    useEffect(() => {
        if (currentUser) {
            const updatedUser = users.find(
                (u) => u.srNo === currentUser.srNo
            );

            if (updatedUser) {
                setCurrentUser(updatedUser);
            }
        }
    }, [users]);
    useEffect(() => {
        if (currentUser) {
            localStorage.setItem("currentUser", JSON.stringify(currentUser));
        }
    }, [currentUser]);
    
    return (
        <UserContext.Provider
            value={{
                users,
                addUser,
                deleteUser,
                currentUser,          
                setCurrentUser,      
                updateUserPermissions,
                updateUser
            }}
        >
            {children}
        </UserContext.Provider>
    );
};
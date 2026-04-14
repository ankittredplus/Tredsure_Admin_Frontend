import { createContext, useState, useEffect } from "react";
import { permissionsConfig } from "../config/permissionsConfig";
export const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(() => {
        const storedUsers = localStorage.getItem("users");
        const parsedUsers = storedUsers ? JSON.parse(storedUsers) : [];

        return parsedUsers.length > 0 ? parsedUsers[0] : null;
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
                    initial[item.name][sub] = {};

                    item.subActions.forEach((action) => {
                        initial[item.name][sub][action] = false;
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
        if (users.length > 0 && !currentUser) {
            setCurrentUser(users[0]);
        }
    }, [users]);
    useEffect(() => {
        localStorage.setItem("users", JSON.stringify(users));
    }, [users]);
    useEffect(() => {
        console.log("CURRENT USER:", currentUser);
    }, [currentUser]);
    return (
        <UserContext.Provider
            value={{
                users,
                addUser,
                deleteUser,
                currentUser,          
                setCurrentUser,      
                updateUserPermissions
            }}
        >
            {children}
        </UserContext.Provider>
    );
};
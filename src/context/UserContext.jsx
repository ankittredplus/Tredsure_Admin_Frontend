import { createContext, useState, useEffect } from "react";
import { permissionsConfig } from "../config/permissionsConfig";
export const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [users, setUsers] = useState(() => {
        const stored = localStorage.getItem("users");
        return stored ? JSON.parse(stored) : [];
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
        if (users.length > 0 && !currentUser) {
            setCurrentUser(users[0]);
        }
    }, [users]);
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
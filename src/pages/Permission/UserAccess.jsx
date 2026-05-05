import "./UserAccess.css";
import { useState, useEffect, useContext } from "react";
import { useLocation } from "react-router-dom";
import DotToggle from "@components/common/DotToggle/DotToggle";
import { UserContext } from "../../context/UserContext";
import { permissionsConfig } from "../../config/permissionsConfig";

const UserAccess = () => {
  const location = useLocation();
  const locationUser = location.state;
  const { users, updateUserPermissions, currentUser, setCurrentUser } = useContext(UserContext);
  const selectedUser = users.find(
    (u) => u.srNo === locationUser?.srNo
  );
  if (!selectedUser) {
    return <div>No user selected</div>;
  }
  const createDefaultPermissions = () => {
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
  const [permissions, setPermissions] = useState(
    selectedUser?.permissions || createDefaultPermissions()
  );
  const togglePermission = (module, action, subModule = null) => {
    setPermissions((prev) => {
      let updated = { ...prev };

      //  SUBMODULE
      if (subModule) {
        const currentSub = prev[module]?.[subModule] || {};
        const newValue = !currentSub[action];

        let updatedSub = {
          ...currentSub,
          [action]: newValue,
        };

        // If submodule view OFF → all OFF
        if (action === "view" && newValue === false) {
          Object.keys(updatedSub).forEach((key) => {
            updatedSub[key] = false;
          });
        }

        updated[module] = {
          ...prev[module],
          [subModule]: updatedSub,
        };
      }

      //  MODULE LEVEL
      else {
        const newValue = !prev[module][action];

        updated[module] = {
          ...prev[module],
          [action]: newValue,
        };

        //  If module view OFF → all submodules OFF
        if (action === "view" && newValue === false) {
          Object.keys(updated[module]).forEach((key) => {
            if (typeof updated[module][key] === "object") {
              Object.keys(updated[module][key]).forEach((subKey) => {
                updated[module][key][subKey] = false;
              });
            }
          });
        }
      }

      return updated;
    });
  };
  useEffect(() => {
    if (!selectedUser) return;

    updateUserPermissions(selectedUser.srNo, permissions);

    if (currentUser?.srNo === selectedUser.srNo) {
      setCurrentUser({
        ...currentUser,
        permissions,
      });
    }
  }, [permissions]);
  useEffect(() => {
    if (selectedUser?.permissions) {
      setPermissions(selectedUser.permissions);
    }
  }, [users]);
  return (
    <div className="ua-container">
      <h2 className="ua-title">User Access Permissions</h2>

      <div className="ua-table">
        {permissionsConfig.map((item, index) => (
          <div key={index}>
            
            {/* MAIN ROW */}
            <div className="ua-row">
              <div className="ua-left">
                <DotToggle
                  active={permissions[item.name]?.view || false}
                  onClick={() => togglePermission(item.name, "view")}
                />
                <span className="ua-name">{item.name}</span>
              </div>

              {/*  Parent actions (FIXED HERE) */}
              {item.actions && (
                <div className="ua-actions">
                  {item.actions.map((action) => (
                    <div className="ua-action" key={action}>
                      <span className="ua-label">
                        {action.charAt(0).toUpperCase() + action.slice(1)}
                      </span>

                      <div
                        className={`ua-toggle ${
                          permissions[item.name]?.[action] ? "active" : ""
                        }`}
                        onClick={() => togglePermission(item.name, action)}
                      >
                        <div className="ua-toggle-circle"></div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* SUB MODULE ROWS */}
            {item.subModules &&
              item.subModules.map((sub, i) => (
                <div
                  className="ua-row ua-sub-row"
                  key={i}
                >
                  {/* LEFT */}
                  <div className="ua-left  ua-sub-left">
                    <span className="ua-subname">{sub.name}</span>
                    <DotToggle
                      active={permissions[item.name]?.[sub.name]?.view || false}
                      onClick={() => togglePermission(item.name, "view", sub.name)}
                    />
                  </div>

                  {/* RIGHT */}
                  <div className="ua-actions">
                    {sub.actions.map((action) => (
                      <div className="ua-action" key={action}>
                        <span className="ua-label">
                          {action.charAt(0).toUpperCase() + action.slice(1)}
                        </span>

                        <div
                          className={`ua-toggle ${
                            permissions[item.name]?.[sub.name]?.[action]
                              ? "active"
                              : ""
                          }`}
                          onClick={() =>
                            togglePermission(item.name, action, sub.name)
                          }
                        >
                          <div className="ua-toggle-circle"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserAccess;
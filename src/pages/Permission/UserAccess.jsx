import "./UserAccess.css";
import { useState, useEffect, useContext } from "react";
import { useLocation } from "react-router-dom";
import DotIcon from "../../assets/images/dot.png";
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
      let updated;

      if (subModule) {
        updated = {
          ...prev,
          [module]: {
            ...prev[module],
            [subModule]: {
              ...prev[module][subModule],
              [action]: !prev[module][subModule][action],
            },
          },
        };
      } else {
        updated = {
          ...prev,
          [module]: {
            ...prev[module],
            [action]: !prev[module][action],
          },
        };
      }
      // SAVE TO CONTEXT
      updateUserPermissions(selectedUser.srNo, updated);

      // SYNC CURRENT USER
      if (currentUser?.srNo === selectedUser.srNo) {
        setCurrentUser({
          ...currentUser,
          permissions: updated,
        });
      }
      return updated;
    });
  };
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
                <img src={DotIcon} alt="dot" className="ua-dot" />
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
                    <img src={DotIcon} alt="dot" className="ua-dot" />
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
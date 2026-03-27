import "./UserAccess.css";
import { useState } from "react";
import DotIcon from "../../assets/images/dot.png";

const permissionsConfig = [
  { name: "Dashboard", actions: ["view"] },
  { name: "Vendor", actions: ["add", "view", "edit", "delete"] },
  { name: "Investor", actions: ["add", "view", "edit", "delete"] },
  { name: "Deal", actions: ["view", "edit", "delete"] },
  { name: "Payout", actions: ["view", "edit", "delete"] },
  { name: "Net Earnings", actions: ["view"] },
  { name: "Transaction Ledger", actions: ["view"] },
  { name: "Setting", actions: ["view", "edit", "delete"] },
  { name: "Contact & Support", actions: ["view", "edit", "delete"] },
  { name: "Report", actions: ["view", "edit", "delete"] },
];

const UserAccess = () => {
  const [permissions, setPermissions] = useState(() => {
    const initial = {};
    permissionsConfig.forEach((item) => {
      initial[item.name] = {};
      item.actions.forEach((action) => {
        initial[item.name][action] = true; 
      });
    });
    return initial;
  });

  const togglePermission = (module, action) => {
    setPermissions((prev) => ({
      ...prev,
      [module]: {
        ...prev[module],
        [action]: !prev[module][action],
      },
    }));
  };

  return (
    <div className="ua-container">
      <h2 className="ua-title">User Access Permissions</h2>

      <div className="ua-table">
        {permissionsConfig.map((item, index) => (
          <div className="ua-row" key={index}>
            
            {/* LEFT SIDE */}
            <div className="ua-left">
              <img src={DotIcon} alt="dot" className="ua-dot" />
              <span className="ua-name">{item.name}</span>
            </div>

            {/* RIGHT SIDE */}
            <div className="ua-actions">
              {item.actions.map((action) => (
                <div className="ua-action" key={action}>
                  <span className="ua-label">
                    {action.charAt(0).toUpperCase() + action.slice(1)}
                  </span>

                  <div
                    className={`ua-toggle ${
                      permissions[item.name][action] ? "active" : ""
                    }`}
                    onClick={() => togglePermission(item.name, action)}
                  >
                    <div className="ua-toggle-circle"></div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default UserAccess;
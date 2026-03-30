import "./UserAccess.css";
import { useState } from "react";
import DotIcon from "../../assets/images/dot.png";

const permissionsConfig = [
  { name: "Dashboard", actions: ["view"] },

  {
    name: "Vendor",
    actions: ["view"],
    subModules: ["Assured Vendors", "Unassured Vendors", "Black listed"],
    subActions: ["add", "view", "edit", "delete"],
  },

  {
    name: "Investor",
    actions: ["view"],
    subModules: ["Standard Investor", "Master Investor", "Referral"],
    subActions: ["add", "view", "edit", "delete"],
  },

  {
    name: "Deal",
    actions: ["view"],
    subModules: ["Present Deals", "Past Deals", "Future Deals"],
    subActions: ["add", "view", "edit", "delete"],
  },

  {
    name: "Payout",
    actions: ["view"],
    subModules: ["Repayment", "Early Repayment", "Admin Wallet"],
    subActions: ["add", "view", "edit", "delete"],
  },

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

      // ✅ Parent actions
      if (item.actions) {
        item.actions.forEach((action) => {
          initial[item.name][action] = true;
        });
      }

      // ✅ Sub modules
      if (item.subModules) {
        item.subModules.forEach((sub) => {
          initial[item.name][sub] = {};

          item.subActions.forEach((action) => {
            initial[item.name][sub][action] = true;
          });
        });
      }
    });

    return initial;
  });

  // ✅ Toggle function (added)
  const togglePermission = (module, action, subModule = null) => {
    setPermissions((prev) => {
      if (subModule) {
        return {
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
        return {
          ...prev,
          [module]: {
            ...prev[module],
            [action]: !prev[module][action],
          },
        };
      }
    });
  };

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

              {/* ✅ Parent actions (FIXED HERE) */}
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
                    <span className="ua-name">{sub}</span>
                    <img src={DotIcon} alt="dot" className="ua-dot" />
                  </div>

                  {/* RIGHT */}
                  <div className="ua-actions">
                    {item.subActions.map((action) => (
                      <div className="ua-action" key={action}>
                        <span className="ua-label">
                          {action.charAt(0).toUpperCase() + action.slice(1)}
                        </span>

                        <div
                          className={`ua-toggle ${
                            permissions[item.name]?.[sub]?.[action]
                              ? "active"
                              : ""
                          }`}
                          onClick={() =>
                            togglePermission(item.name, action, sub)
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
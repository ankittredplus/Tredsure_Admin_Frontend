export const permissionsConfig = [

  { name: "Dashboard", 
    actions: ["view"] 
  },

  {
    name: "Vendor",
    actions: ["view"],
    subModules: ["AssuredVendors", "UnassuredVendors", "Blacklisted"],
    subActions: ["add", "view", "edit", "delete"],
  },

  {
    name: "Investor",
    actions: ["view"],
    subModules: ["StandardInvestor", "MasterInvestor", "Referrals"],
    subActions: ["add", "view", "edit", "delete"],
  },

  {
    name: "Deal",
    actions: ["view"],
    subModules: ["present", "past", "future"],
    subActions: ["add", "view", "edit", "delete"],
  },

  {
    name: "Payouts",
    actions: ["view"],
    subModules: ["Repayment", "EarlyRepayment", "AdminWallet"],
    subActions: ["add", "view", "edit", "delete"],
  },

  { name: "NetEarnings", actions: ["view"] },
  { name: "TransactionLedger", actions: ["view"] },
  { name: "Permission", actions: ["view","edit","delete"] },
  { name: "Setting", actions: ["view", "edit", "delete"] },
  { name: "Contact&Support", actions: ["view", "edit", "delete"] },
  { name: "Reports", actions: ["view", "edit", "delete"] },
];
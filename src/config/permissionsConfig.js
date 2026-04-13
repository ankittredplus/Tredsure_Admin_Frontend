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
    subModules: ["StandardInvestor", "MasterInvestor", "Referral"],
    subActions: ["add", "view", "edit", "delete"],
  },

  {
    name: "Deal",
    actions: ["view"],
    subModules: ["PresentDeals", "PastDeals", "FutureDeals"],
    subActions: ["add", "view", "edit", "delete"],
  },

  {
    name: "Payout",
    actions: ["view"],
    subModules: ["Repayment", "EarlyRepayment", "AdminWallet"],
    subActions: ["add", "view", "edit", "delete"],
  },

  { name: "NetEarnings", actions: ["view"] },
  { name: "TransactionLedger", actions: ["view"] },
  { name: "Permission", actions: ["add"] },
  { name: "Setting", actions: ["view", "edit", "delete"] },
  { name: "Contact&Support", actions: ["view", "edit", "delete"] },
  { name: "Report", actions: ["view", "edit", "delete"] },
];
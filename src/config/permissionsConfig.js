export const permissionsConfig = [

  { name: "Dashboard", 
    actions: ["view"] 
  },

  {
    name: "Vendor",
    actions: ["view"],
    subModules: [
      {
        name: "AssuredVendors",
        actions: ["add", "view", "edit", "delete"]
      },
      {
        name: "UnassuredVendors",
        actions: ["add", "view", "edit", "delete"]
      },
      {
        name: "Blacklisted",
        actions: ["view", "edit", "delete"]
      }
    ]
  },

  {
    name: "Investor",
    actions: ["view"],
    subModules: [
      {
        name: "StandardInvestor",
        actions: ["view", "edit"]
      },
      {
        name: "MasterInvestor",
        actions: ["add", "view", "edit", "delete"]
      },
      {
        name: "Referrals",
        actions: ["view", "edit"]
      }
    ]
  },

  {
    name: "Deal",
    actions: ["view"],
    subModules: [
      {
        name: "present",
        actions: ["add", "view", "delete"]
      },
      {
        name: "past",
        actions: ["view"]
      },
      {
        name: "future",
        actions: ["view", "edit", "delete"]
      }
    ]
  },

  {
    name: "Payouts",
    actions: ["view"],
    subModules: [
      {
        name: "Repayment",
        actions: ["view"]
      },
      {
        name: "EarlyRepayment",
        actions: ["view"]
      },
      {
        name: "AdminWallet",
        actions: ["view",]
      }
    ]
  },

  { name: "NetEarnings", actions: ["view"] },
  { name: "TransactionLedger", actions: ["view"] },
  { name: "Permission", actions: ["add", "view", "edit", "delete"] },
  { name: "Setting", actions: ["view", "edit", "delete"] },
  { name: "Contact&Support", actions: ["view"] },
  { name: "Reports", actions: ["view"] },
];
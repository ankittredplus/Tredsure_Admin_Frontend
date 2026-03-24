// dealsColumns.js

export const dealsColumns = [
  {
    key: "srNo",
    label: "Sr no.",
  },
  {
    key: "name",
    label: "Name",
    type: "search", // for search input
    placeholder: "Search company...",
  },
  {
    key: "dealDate",
    label: "Date of Deal",
    type: "dateRange",
  },
  {
    key: "dealAmount",
    label: "Deal Amount",
    type: "range",
    prefix: "₹",
  },
  {
    key: "unsoldAmount",
    label: "Unsold Amount",
    type: "range",
    prefix: "₹",
  },
  {
    key: "soldAmount",
    label: "Sold Amount",
    type: "range",
    prefix: "₹",
  },
  {
    key: "repaymentDate",
    label: "Repayment",
    type: "dateRange",
  },
  {
    key: "investorCount",
    label: "Investor",
  },
  {
    key: "expiryDays",
    label: "Expiry Days",
  },
  {
    key: "dealDays",
    label: "Deal Days",
  },
  {
    key: "action",
    label: "Action",
    type: "action",
  },
];
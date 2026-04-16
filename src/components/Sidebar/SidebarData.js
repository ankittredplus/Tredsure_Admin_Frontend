import DashboardIcon from "../../assets/images/DashboardIcon.png";
import VendorIcon from "../../assets/images/VendorIcon.png";
import InvestorIcon from "../../assets/images/InvestorIcon.png";
import DealIcon from "../../assets/images/dealicon.png";
import PayoutsIcon from "../../assets/images/PayoutsIcon.png";
import EarningsIcon from "../../assets/images/EarningsIcon.png";
import HistoryIcon from "../../assets/images/HistoryIcon.png";
import PermissionIcon from "../../assets/images/PermissionIcon.png";
import SettingIcon from "../../assets/images/SettingIcon.png";
import ContactIcon from "../../assets/images/ContactIcon.png";
import ReportIcon from "../../assets/images/ReportIcon.png";
import DashboardActiveIcon from "../../assets/images/DashboardActiveIcon.png";
import VendorActiveIcon from "../../assets/images/VendorActiveIcon.png";
import InvestorActiveIcon from "../../assets/images/InvestorActiveIcon.png";
import DealActiveIcon from "../../assets/images/DealActiveIcon.png";
import PayoutsActiveIcon from "../../assets/images/PayoutsActiveIcon.png";
import EarningsActiveIcon from "../../assets/images/EarningsActiveIcon.png";
import HistoryActiveIcon from "../../assets/images/HistoryActiveIcon.png";
import PermissionActiveIcon from "../../assets/images/PermissionActiveIcon.png";
import SettingActiveIcon from "../../assets/images/SettingActiveIcon.png";
import ContactActiveIcon from "../../assets/images/ContactActiveIcon.png";
import ReportActiveIcon from "../../assets/images/ReportActiveIcon.png";

export const SidebarData = [
    { label: "Dashboard", module: "Dashboard", icon: DashboardIcon, activeIcon: DashboardActiveIcon, path: "/dashboard" },
    {
        label: "Vendor",
        module: "Vendor",
        icon: VendorIcon,
        activeIcon: VendorActiveIcon,
        children: [
            { label: "Assured Vendors", subModule: "AssuredVendors", path: "/vendor/assured-vendors" },
            { label: "Unassured Vendors", subModule: "UnassuredVendors", path: "/vendor/unassured-vendors" },
            { label: "Blacklisted", subModule: "Blacklisted", path: "/vendor/blacklisted-vendors" },
        ],    
    },
    {
        label: "Investor",
        module: "Investor",
        icon: InvestorIcon,
        activeIcon: InvestorActiveIcon,
        children: [
            { label: "Standard Investor", subModule: "StandardInvestor", path: "/investor/standard" },
            { label: "Master Investor", subModule: "MasterInvestor", path: "/investor/master" },
            { label: "Referrals", subModule: "Referrals", path: "/investor/referrals" },
        ],
    },
    {
        label: "Deal",
        module: "Deal",
        icon: DealIcon,
        activeIcon: DealActiveIcon,
        children: [
            { label: "Present Deals", subModule: "present", path: "/deals/present" },
            { label: "Past Deals", subModule: "past", path: "/deals/past" },
            { label: "Future Deals", subModule: "future", path: "/deals/future" },
        ],
    },
    {
        label: "Payouts",
        module: "Payouts",
        icon: PayoutsIcon,
        activeIcon: PayoutsActiveIcon,
        children: [
            { label: "Repayment", subModule: "Repayment", path: "/payout/repayment" },
            { label: "Early Repayment", subModule: "EarlyRepayment", path: "/payout/earlyrepayment" },
            { label: "Admin Wallet", subModule: "AdminWallet", path: "/wallet" },
        ],
    },
    { label: "Net Earnings", module: "NetEarnings", icon: EarningsIcon, activeIcon: EarningsActiveIcon, path: "/net-earnings" },
    { label: "Transaction Ledger", module: "TransactionLedger", icon: HistoryIcon, activeIcon: HistoryActiveIcon, path: "/transaction-ledger" },
    { label: "Permission", module: "Permission", icon: PermissionIcon, activeIcon: PermissionActiveIcon, path: "/permission" },
    { label: "Setting", module: "Setting", icon: SettingIcon, activeIcon: SettingActiveIcon, path: "/settings" },
    { label: "Contact & Support", module: "Contact&Support", icon: ContactIcon, activeIcon: ContactActiveIcon, path: "/contactsupport" },
    { label: "Reports", module: "Reports", icon: ReportIcon, activeIcon: ReportActiveIcon, path: "/reports" },
];

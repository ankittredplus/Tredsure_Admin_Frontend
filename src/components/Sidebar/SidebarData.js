import DashboardIcon from "../../assets/images/DashboardIcon.png";
import VendorIcon from "../../assets/images/VendorIcon.png";
import InvestorIcon from "../../assets/images/InvestorIcon.png";
import DealIcon from "../../assets/images/dealicon.png";
import PayoutsIcon from "../../assets/images/PayoutsIcon.png";
// import WalletIcon from "../../assets/images/WalletIcon.png";
import EarningsIcon from "../../assets/images/EarningsIcon.png";
import HistoryIcon from "../../assets/images/HistoryIcon.png";
import PermissionIcon from "../../assets/images/PermissionIcon.png";
import SubscriptionIcon from "../../assets/images/SubscriptionIcon.png";
import SettingIcon from "../../assets/images/SettingIcon.png";
import ContactIcon from "../../assets/images/ContactIcon.png";
import ReportIcon from "../../assets/images/ReportIcon.png";

import DashboardActiveIcon from "../../assets/images/DashboardActiveIcon.png";
import VendorActiveIcon from "../../assets/images/VendorActiveIcon.png";
import InvestorActiveIcon from "../../assets/images/InvestorActiveIcon.png";
import DealActiveIcon from "../../assets/images/DealActiveIcon.png";
import PayoutsActiveIcon from "../../assets/images/PayoutsActiveIcon.png";
// import WalletActiveIcon from "../../assets/images/WalletActiveIcon.png";
import EarningsActiveIcon from "../../assets/images/EarningsActiveIcon.png";
import HistoryActiveIcon from "../../assets/images/HistoryActiveIcon.png";
import PermissionActiveIcon from "../../assets/images/PermissionActiveIcon.png";
import SubscriptionActiveIcon from "../../assets/images/SubscriptionActiveIcon.png";
import SettingActiveIcon from "../../assets/images/SettingActiveIcon.png";
import ContactActiveIcon from "../../assets/images/ContactActiveIcon.png";
import ReportActiveIcon from "../../assets/images/ReportActiveIcon.png";

export const SidebarData = [
    { label: "Dashboard", icon: DashboardIcon, activeIcon: DashboardActiveIcon, path: "/dashboard" },
    {
        label: "Vendor",
        icon: VendorIcon,
        activeIcon: VendorActiveIcon,
        children: [
            { label: "Assured Vendors", path: "/vendor/assured-vendors" },
            { label: "Unassured Vendors", path: "/vendor/unassured-vendors" },
             { label: "Blacklisted", path: "/vendor/blacklisted-vendors" },
        ],
    },
    {
        label: "Investor",
        icon: InvestorIcon,
        activeIcon: InvestorActiveIcon,
        children: [
            { label: "Standard Investor", path: "/investor/standard" },
            { label: "Master Investor", path: "/investor/master" },
            { label: "Referrals", path: "/investor/referrals" },
        ],
    },
    {
        label: "Deal",
        icon: DealIcon,
        activeIcon: DealActiveIcon,
        children: [
            { label: "Present Deals", path: "/deals/present" },
            { label: "Past Deals", path: "/deals/past" },
            { label: "Future Deals", path: "/deals/future" },
        ],
    },
    {
        label: "Payouts",
        icon: PayoutsIcon,
        activeIcon: PayoutsActiveIcon,
        children: [
            { label: "Pending", path: "/payout/pending" },
            { label: "Completed", path: "/payout/completed" },
            { label: "Admin Wallet", path: "/wallet" },
        ],
    },
    // { label: "Admin Wallet", icon: WalletIcon, activeIcon: WalletActiveIcon, path: "/wallet" },
    { label: "Net Earnings", icon: EarningsIcon, activeIcon: EarningsActiveIcon, path: "/net-earnings" },
    { label: "Transaction Ledger", icon: HistoryIcon, activeIcon: HistoryActiveIcon, path: "/transaction-ledger" },
    { label: "Permission", icon: PermissionIcon, activeIcon: PermissionActiveIcon, path: "/permission" },
    {
        label: "Subscriptions",
        icon: SubscriptionIcon,
        activeIcon: SubscriptionActiveIcon,
        children: [
            { label: "Plans", path: "/subscriptions/plans" },
            { label: "Renewals", path: "/subscriptions/renewals" },
        ],
    },
    { label: "Setting", icon: SettingIcon, activeIcon: SettingActiveIcon, path: "/settings" },
    { label: "Contact & Support", icon: ContactIcon, activeIcon: ContactActiveIcon, path: "/contact-support" },
    { label: "Reports", icon: ReportIcon, activeIcon: ReportActiveIcon, path: "/reports" },
];

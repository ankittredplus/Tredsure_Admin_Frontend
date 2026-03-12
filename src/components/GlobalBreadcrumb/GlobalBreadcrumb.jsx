import { useLocation } from "react-router-dom";
import DashboardIcon from "../assets/images/DashboardIcon.png";
import NotificationIcon from "../assets/images/dash_notification.png";
import "./GlobalBreadcrumb.css";

const GlobalBreadcrumb = () => {
  const location = useLocation();

  const getPageName = () => {
    if (location.pathname.includes("notification")) return "Notification";
    if (location.pathname.includes("vendor")) return "Vendor";
    if (location.pathname.includes("dashboard")) return "Dashboard";
    return "";
  };

  return (
    <div className="global-breadcrumb">
      <div className="breadcrumb-pill">
        <img src={DashboardIcon} className="crumb-icon" />
        <span>Dashboard</span>

        <span className="crumb-arrow">›</span>

        <img src={NotificationIcon} className="crumb-icon" />
        <span className="active">{getPageName()}</span>
      </div>
    </div>
  );
};

export default GlobalBreadcrumb;

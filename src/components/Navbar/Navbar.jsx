import "../../breadcrumb.system.css";
import "./Navbar.css";
import { useState, useEffect, useRef, useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiMenu, FiChevronLeft } from "react-icons/fi";
import Notification from "../../assets/images/dash_notification.png";
import Calender from "../../assets/images/dash_calander.png";
import Message from "../../assets/images/dash_msg.png";
import Ankit from "../../assets/images/ankit.png";
import Add from "../../assets/images/adddata.png";
import Left from "../../assets/images/arrowleft.png";
import Search01BarIcon from "../../assets/images/search01.png";
// import ScheduleIcon from "../../assets/images/Schedule.png";
// import DashboardIcon from "../../assets/images/dashboard.png";
// import ProfileIcon from "../../assets/images/profile.png";
// import SearchBarIcon from "../../assets/images/Searchbar.png";
// import VendorIcon from "../../assets/images/VendorIcon.png";
// import EditIcon from "../../assets/images/edit.png";
// import InvestorIcon from "../../assets/images/investorIcon.png";
// import DealIcon from "../../assets/images/dealicon.png";
// import PersonCardIcon from "../../assets/images/personcard.png";
// import RepaymentIcon from "../../assets/images/repayment.png";
// import LockKeyIcon from "../../assets/images/lockkey.png";
import defaultAvatar from "../../assets/images/default-avatar.png";
import GlobalBreadcrumb from "@/components/GlobalBreadcrumb/GlobalBreadcrumb";
import { UserContext } from "../../context/UserContext";

const Navbar = ({ setSidebarOpen }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const addBtnRef = useRef(null);
    const { currentUser, setCurrentUser } = useContext(UserContext);
    const currentPath = location.pathname;
    const isVendorDetailsPage =
     location.pathname.match(
      /^\/vendor\/(assured-vendors|unassured-vendors|blacklisted-vendors)\/[^/]+$/
    );
    const isBroadcastOrNotification =
      location.pathname === "/broadcast-center" ||
      location.pathname === "/notification";

    const customTitles = {
       wallet: "Admin Wallet",
       earlyrepayment: "Early Repayment",
       contactsupport: "Contact & Support",
    };

    const formatTitle = (path) => {
      const segments = path.split("/").filter(Boolean);   
      if (segments.length === 0) return "Dashboard";   
      let lastSegment = segments[segments.length - 1];   
      // handle numeric routes (e.g. /detail/123)
      if (!isNaN(lastSegment)) {
        lastSegment = segments[segments.length - 2];
      }    
      // ✅ custom titles (now works correctly)
      if (customTitles[lastSegment]) {
        return customTitles[lastSegment];
      }   
      // 👉 Custom fix for deals pages (unchanged)
      if (segments[0] === "deals" && segments[1]) {
        return `${segments[1]
          .replace(/-/g, " ")
          .replace(/\b\w/g, (c) => c.toUpperCase())} Deals`;
      } 
      // default formatting (unchanged)
      return lastSegment
        .replace(/-/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());
    };

    const getAddPath = (path) => {
        if (path.includes("vendor")) return "/vendors/create";
        if (path.includes("deal")) return "/add-deal";
        if (path.includes("investor")) return "/add-investor";
        return "/add-data";
    };
    
    const getBackPath = (path) => {
        if (path.includes("vendor")) return "/vendor/assured-vendors";
        if (path.includes("vendor-details-deal")) return "/vendor-details";
        return "/add-data";
    };

    const handleAddClick = () => {
      if (currentPath.startsWith("/permission")) {
        const rect = addBtnRef.current.getBoundingClientRect();
        window.dispatchEvent(
          new CustomEvent("openPermissionModal", { detail: rect }) 
        );
      } else if (currentPath.startsWith("/investor/master")) {
        const rect = addBtnRef.current.getBoundingClientRect();
        window.dispatchEvent(
          new CustomEvent("openMasterModal", { detail: rect })
        );
      } else if (currentPath === "/deals/present") {
        navigate("/deals/create");
      } else {
        navigate(getAddPath(location.pathname));
      }
    };
    const handleBackClick = () => navigate(getBackPath(location.pathname));
    const isProfile = location.pathname === "/profile";
    const [searchQuery, setSearchQuery] = useState("");
    const isInvestorPage = location.pathname.startsWith("/investor");
    const shouldHideTitle = (pathname) => {
      return (
        pathname.includes("referee") ||
        pathname.includes("/payout/repayment/past") ||
        pathname.includes("/payout/repayment/detail") ||
        pathname.includes("/payout/earlyrepayment/past") ||
        pathname.includes("/payout/earlyrepayment/detail") ||
        pathname.match(/^\/vendor\/(assured-vendors|unassured-vendors|blacklisted-vendors)\/[^/]+(\/edit)?$/) ||
        pathname.match(/^\/vendors\/edit\/[^/]+$/) ||
        pathname.match(/^\/vendor\/(assured-vendors|unassured-vendors|blacklisted-vendors)\/[^/]+\/deals(\/.*)?$/) ||
        pathname.includes("/financials") ||
        pathname.match(/^\/deals\/(present|past|future)\/detail\//) ||
        pathname === "/vendors/create" ||
        pathname === "/notification" ||
        pathname === "/profile" ||
        pathname === "/broadcast-center" ||
        pathname === "/broadcast-history" ||
        pathname === "/broadcast-schedule" ||
        pathname === "/broadcast-add-category" ||
        pathname === "/calendar" ||
        pathname === "/deals/create" ||
        pathname === "/permission/useraccess" ||
        pathname === "/investor/details/deals" ||
        pathname === "/investor/details/individual" ||
        pathname === "/investor/details/company" ||
        pathname === "/investor/details/nri" ||
        pathname === "/investor/details/master" ||
        pathname === "/investor/details/referrals"
      );
    };
    const getPageTitle = (pathname) => {    
      if (shouldHideTitle(pathname)) return null;
      if (pathname === "/investor/standard") return "Standard Investor";
      if (pathname === "/investor/master") return "Master Investor";
      if (pathname === "/investor/referrals") return "Referrals Investor";
      if (pathname.match(/^\/deals\/(present|past|future)\/detail\/\d+$/)) {
        return "Deal Detail";
      }
      return formatTitle(pathname);
    };
    const getProfileImage = (user) => {
      if (user?.designation === "Super Admin") {
        return Ankit;
      }
  
      return user?.profileImage || defaultAvatar;
    };

    return (
      <>  
        <nav
          className={`navbar 
          ${isProfile ? "navbar-profile" : ""} 
          ${isBroadcastOrNotification ? "navbar-broadcast" : ""}`}
        >
            <FiMenu
              className="mobile-menu-btn"
              onClick={() => setSidebarOpen(prev => !prev)}
            />
            {( currentPath === "/vendor-details" || currentPath === "/vendor-details-deal"|| currentPath === "/financial-overview-reports") &&
                <div className="icon-width">
                    <div className="nav-icon nav-icon-add" onClick={handleBackClick}>
                        <img src={Left} alt="add" className="nav-img" />
                    </div>
                </div>
            }

            {/* ===== BREADCRUMB ROW (MOVED HERE) ===== */}
            <div className="nav-left">

                <GlobalBreadcrumb />

                {location.pathname.match(/^\/vendor\/(assured-vendors|unassured-vendors|blacklisted-vendors)\/[^/]+\/deals(\/.*)?$/) && (
                  <div className="nav-deal-title">
                    <div className="nav-deal-wrapper">
                    <button
                      className="nav-back-square"
                      onClick={() => {
                        const id = location.pathname.split("/")[3];
                        const vendorType = location.pathname.split("/")[2];
                        navigate(`/vendor/${vendorType}/${id}`);
                      }}
                    >
                    <FiChevronLeft className="nav-back-icon" />
                    </button>                  
                    <h2 className="nav-title-deals">List of Deals</h2>
                    </div>
                  </div>
                )}

                {/* {(location.pathname === "/vendors/create") && (
                    <div className="breadcrumb-pill">
                        <div className="crumb clickable" onClick={() => navigate("/vendor/assured-vendors")}>
                            <img src={VendorIcon} className="crumb-icon" />
                            Assured Vendors
                        </div>
                        <span className="crumb-arrow">›</span>
                        <div className="crumb active">
                            <img src={EditIcon} className="crumb-icon" />
                            Create Vendor
                        </div>
                    </div>
                )} */}

                {/* {(
                  location.pathname.match(/^\/vendor\/(assured-vendors|unassured-vendors|blacklisted-vendors)\/[^/]+$/) ||
                  location.pathname.match(/^\/vendors\/edit\/[^/]+$/)
                ) && (() => {
                
                  const vendorType = location.pathname.includes("/vendors/edit/")
                    ? "assured-vendors"
                    : location.pathname.split("/")[2];
                
                  const isEdit = location.pathname.includes("/vendors/edit/");
                
                  const vendorLabel =
                    vendorType === "assured-vendors"
                      ? "Assured Vendors"
                      : vendorType === "unassured-vendors"
                      ? "Unassured Vendors"
                      : "Blacklisted Vendors";
                
                  const vendorPath = `/vendor/${vendorType}`;
                
                  return (
                    <div className="breadcrumb-pill">
                    
                      <div
                        className="crumb clickable"
                        onClick={() => navigate(vendorPath)}
                      >
                        <img src={VendorIcon} className="crumb-icon" />
                        {vendorLabel}
                      </div>
                  
                      <span className="crumb-arrow">›</span>
                  
                      <div className="crumb active">
                        <img src={isEdit ? EditIcon : VendorIcon} className="crumb-icon" />
                        {isEdit ? "Edit Vendor" : "Vendor Details"}
                      </div>
                  
                    </div>
                  );
                })()} */}

                {/* {location.pathname.match(/\/vendor\/(assured-vendors|unassured-vendors|blacklisted-vendors)\/[^/]+\/financials\/\d{4}-\d{2}/) && (() => {
                  const segments = location.pathname.split("/");
                  const vendorType = segments[2];
                  const id = segments[3];

                  const vendorLabel =
                    vendorType === "assured-vendors"
                      ? "Assured Vendors"
                      : vendorType === "unassured-vendors"
                      ? "Unassured Vendors"
                      : "Blacklisted Vendors";

                  return (
                    <div className="breadcrumb-pill">
                    
                      <div
                        className="crumb clickable"
                        onClick={() => navigate(`/vendor/${vendorType}`)}
                      >
                        <img src={VendorIcon} className="crumb-icon" />
                        {vendorLabel}
                      </div>
                  
                      <span className="crumb-arrow">›</span>
                  
                      <div
                        className="crumb clickable"
                        onClick={() => navigate(`/vendor/${vendorType}/${id}`)}
                      >
                        <img src={VendorIcon} className="crumb-icon" />
                        Vendor Details
                      </div>
                  
                      <span className="crumb-arrow">›</span>
                  
                      <div className="crumb active">
                        <img src={DealIcon} className="crumb-icon" />
                        Company Financial Details
                      </div>
                  
                    </div>
                  );
                
                })()} */}

                {/* ===== MASTER INVESTOR BREADCRUMBS ===== */}

                {/* 1. MASTER DETAILS */}
                {/* {location.pathname === "/investor/details/master" &&
                 location.state?.type === "master" && (
                  <div className="breadcrumb-pill">
                  
                    <div
                      className="crumb clickable"
                      onClick={() => navigate("/investor/master")}
                    >
                      <img src={InvestorIcon} className="crumb-icon" />
                      Master Investor
                    </div>
                
                    <span className="crumb-arrow">›</span>
                
                    <div className="crumb active">
                      <img src={InvestorIcon} className="crumb-icon" />
                      Master Investor Detail
                    </div>
                
                  </div>
                )}                 */}

                {/* 2. MASTER DEALS */}
                {/* {location.pathname === "/investor/details/deals" &&
                 location.state?.type === "master" && (
                  <div className="breadcrumb-pill">
                  
                    <div
                      className="crumb clickable"
                      onClick={() => navigate("/investor/master")}
                    >
                      <img src={InvestorIcon} className="crumb-icon" />
                      Master Investor
                    </div>
                
                    <span className="crumb-arrow">›</span>
                
                    <div
                      className="crumb clickable"
                      onClick={() => navigate("/investor/details/master")}
                    >
                      <img src={InvestorIcon} className="crumb-icon" />
                      Master Investor Detail
                    </div>
                
                    <span className="crumb-arrow">›</span>
                
                    <div className="crumb active">
                      <img src={DealIcon} className="crumb-icon" />
                      List of Deals
                    </div>
                
                  </div>
                )} */}

                {/* 3. MASTER LISTING */}
                {/* {location.pathname === "/investor/listing" &&
                 location.state?.type === "master" && (
                  <div className="breadcrumb-pill">
                  
                    <div
                      className="crumb clickable"
                      onClick={() => navigate("/investor/master")}
                    >
                      <img src={InvestorIcon} className="crumb-icon" />
                      Master Investor
                    </div>
                
                    <span className="crumb-arrow">›</span>
                
                    <div
                      className="crumb clickable"
                      onClick={() => navigate("/investor/details/master")}
                    >
                      <img src={InvestorIcon} className="crumb-icon" />
                      Master Investor Detail
                    </div>
                
                    <span className="crumb-arrow">›</span>
                
                    <div className="crumb active">
                      <img src={InvestorIcon} className="crumb-icon" />
                      List of Investor
                    </div>
                
                  </div>
                )} */}

                {/* ===== REFERRAL DETAILS ===== */}
                {/* {location.pathname === "/investor/details/referrals" && (
                  <div className="breadcrumb-pill">
                  
                    <div
                      className="crumb clickable"
                      onClick={() => navigate("/investor/referrals")}
                    >
                      <img src={InvestorIcon} className="crumb-icon" />
                      Referral Investor
                    </div>
                
                    <span className="crumb-arrow">›</span>
                
                    <div className="crumb active">
                      <img src={InvestorIcon} className="crumb-icon" />
                      Referral Investor Detail
                    </div>
                
                  </div>
                )} */}

                {/* ===== REFERRAL DEALS ===== */}
                {/* {location.pathname === "/investor/referral/details/deals" && (
                  <div className="breadcrumb-pill">
                  
                    <div
                      className="crumb clickable"
                      onClick={() => navigate("/investor/referrals")}
                    >
                      <img src={InvestorIcon} className="crumb-icon" />
                      Referral Investor
                    </div>
                
                    <span className="crumb-arrow">›</span>
                
                    <div
                      className="crumb clickable"
                      onClick={() => navigate("/investor/details/referrals")}
                    >
                      <img src={InvestorIcon} className="crumb-icon" />
                      Referral Investor Detail
                    </div>
                
                    <span className="crumb-arrow">›</span>
                
                    <div className="crumb active">
                      <img src={DealIcon} className="crumb-icon" />
                      List of Deals
                    </div>
                
                  </div>
                )} */}

                {/* ===== REFERRAL LISTING ===== */}
                {/* {location.pathname === "/investor/referral/listing" && (
                  <div className="breadcrumb-pill">
                  
                    <div
                      className="crumb clickable"
                      onClick={() => navigate("/investor/referrals")}
                    >
                      <img src={InvestorIcon} className="crumb-icon" />
                      Referral Investor
                    </div>
                
                    <span className="crumb-arrow">›</span>
                
                    <div
                      className="crumb clickable"
                      onClick={() => navigate("/investor/details/referrals")}
                    >
                      <img src={InvestorIcon} className="crumb-icon" />
                      Referral Investor Detail
                    </div>
                
                    <span className="crumb-arrow">›</span>
                
                    <div className="crumb active">
                      <img src={InvestorIcon} className="crumb-icon" />
                      Referral Listing
                    </div>
                
                  </div>
                )} */}

                {/* {location.pathname === "/payout/repayment/past" && (
                  <div className="breadcrumb-pill">
                  
                    <div
                      className="crumb clickable"
                      onClick={() => navigate("/payout/repayment")}
                    >
                      <img src={RepaymentIcon} className="crumb-icon" />
                      Repayment
                    </div>
                
                    <span className="crumb-arrow">›</span>
                
                    <div className="crumb active">
                      <img src={RepaymentIcon} className="crumb-icon" />
                      Past Repayment
                    </div>
                
                  </div>
                )} */}

                {/* {location.pathname === "/payout/repayment/past/detail" && (
                  <div className="breadcrumb-pill">
                  
                    <div
                      className="crumb clickable"
                      onClick={() => navigate("/payout/repayment")}
                    >
                      <img src={RepaymentIcon} className="crumb-icon" />
                      Repayment
                    </div>
                
                    <span className="crumb-arrow">›</span>
                
                    <div className="crumb clickable" onClick={() => navigate("/payout/repayment/past")}>
                      <img src={RepaymentIcon} className="crumb-icon" />
                       Past Repayment 
                    </div>
                
                    <span className="crumb-arrow">›</span>
                
                    <div className="crumb active">
                      <img src={RepaymentIcon} className="crumb-icon" />
                      Past Repayment Details
                    </div>
                
                  </div>
                )} */}

                {/* {location.pathname === "/payout/repayment/detail" && (
                  <div className="breadcrumb-pill">
                  
                    <div
                      className="crumb clickable"
                      onClick={() => navigate("/payout/repayment")}
                    >
                      <img src={RepaymentIcon} className="crumb-icon" />
                      Repayment
                    </div>
                
                    <span className="crumb-arrow">›</span>
                
                    <div className="crumb active">
                      <img src={RepaymentIcon} className="crumb-icon" />
                      Repayment Details
                    </div>
                
                  </div>
                )}                */}

                {/* {location.pathname === "/payout/earlyrepayment/past" && (
                  <div className="breadcrumb-pill">
                  
                    <div
                      className="crumb clickable"
                      onClick={() => navigate("/payout/earlyrepayment")}
                    >
                      <img src={RepaymentIcon} className="crumb-icon" />
                      Early Repayment
                    </div>
                
                    <span className="crumb-arrow">›</span>
                
                    <div className="crumb active">
                      <img src={RepaymentIcon} className="crumb-icon" />
                      Past Early Repayment
                    </div>
                
                  </div>
                )} */}

                {/* {location.pathname === "/payout/earlyrepayment/past/detail" && (
                  <div className="breadcrumb-pill">
                  
                    <div
                      className="crumb clickable"
                      onClick={() => navigate("/payout/earlyrepayment")}
                    >
                      <img src={RepaymentIcon} className="crumb-icon" />
                      Early Repayment
                    </div>
                
                    <span className="crumb-arrow">›</span>
                
                    <div className="crumb clickable" onClick={() => navigate("/payout/earlyrepayment/past")}>
                      <img src={RepaymentIcon} className="crumb-icon" />
                       Past Early Repayment 
                    </div>
                
                    <span className="crumb-arrow">›</span>
                
                    <div className="crumb active">
                      <img src={RepaymentIcon} className="crumb-icon" />
                      Past Early Repayment Details
                    </div>
                
                  </div>
                )} */}

                {/* {location.pathname === "/payout/earlyrepayment/detail" && (
                  <div className="breadcrumb-pill">
                  
                    <div
                      className="crumb clickable"
                      onClick={() => navigate("/payout/earlyrepayment")}
                    >
                      <img src={RepaymentIcon} className="crumb-icon" />
                      Early Repayment
                    </div>
                
                    <span className="crumb-arrow">›</span>
                
                    <div className="crumb active">
                      <img src={RepaymentIcon} className="crumb-icon" />
                      Early Repayment Details
                    </div>
                
                  </div>
                )} */}

                {/* {location.pathname === "/permission/useraccess" && (
                  <div className="breadcrumb-pill">
                  
                    <div
                      className="crumb clickable"
                      onClick={() => navigate("/permission")}
                    >
                      <img src={LockKeyIcon} className="crumb-icon" />
                      Permission
                    </div>
                
                    <span className="crumb-arrow">›</span>
                
                    <div className="crumb active">
                      <img src={EditIcon} className="crumb-icon" />
                      User Access Permissions
                    </div>
                
                  </div>
                )} */}

                {/* {location.pathname === "/investor/details/deals" &&
                  location.state?.type !== "master" && (
                  <div className="breadcrumb-pill">
                  
                    <div
                      className="crumb clickable"
                      onClick={() => navigate("/investor/standard")}
                    >
                      <img src={InvestorIcon} className="crumb-icon" />
                      Standard Investor
                    </div>                               
                
                    <span className="crumb-arrow">›</span>
                
                    <div
                      className="crumb clickable"
                      onClick={() => navigate("/investor/details/individual")}
                    >
                      <img src={InvestorIcon} className="crumb-icon" />
                      Standard Investor Details
                    </div>
                
                    <span className="crumb-arrow">›</span>
                
                    <div className="crumb active">
                      <img src={DealIcon} className="crumb-icon" />
                      List of Deals
                    </div>
                
                  </div>
                )} */}

                {/* {location.pathname.match(/^\/investor\/details\/(individual|company|nri)$/) && (
                  <div className="breadcrumb-pill">
                  
                    <div
                      className="crumb clickable"
                      onClick={() => navigate("/investor/standard")}
                    >
                      <img src={InvestorIcon} className="crumb-icon" />
                       Standard Investor
                    </div>
                
                    <span className="crumb-arrow">›</span>
                
                    <div className="crumb active">
                      <img src={InvestorIcon} className="crumb-icon" />
                      Standard Investor Details
                    </div>
                
                  </div>
                )} */}
                
                {/* {location.pathname === "/investor/submission" && (
                  <div className="breadcrumb-pill">
                    <div className="crumb clickable" onClick={() => navigate("/investor/standard")}>
                      <img src={InvestorIcon} className="crumb-icon" />
                      Standard Investor
                    </div>                               
                    <span className="crumb-arrow">›</span>
                    <div className="crumb clickable" onClick={() => navigate("/investor/details/company")}>
                      <img src={InvestorIcon} className="crumb-icon" />
                      Standard Investor Details
                    </div>
                    <span className="crumb-arrow">›</span>
                    <div className="crumb active">
                      <img src={DealIcon} className="crumb-icon" />
                      View Submission
                    </div>
                  </div>
                )} */}

                {/* {location.pathname === "/investor/referral-listing" && (
                  <div className="breadcrumb-pill">
                    <div
                      className="crumb clickable"
                      onClick={() => navigate("/investor/standard")}
                    >
                      <img src={InvestorIcon} className="crumb-icon" />
                      Standard Investor
                    </div>                               
                    <span className="crumb-arrow">›</span>
                    <div
                      className="crumb clickable"
                      onClick={() => navigate("/investor/details/individual")}
                    >
                      <img src={InvestorIcon} className="crumb-icon" />
                      Standard Investor Details
                    </div>
                    <span className="crumb-arrow">›</span>
                    <div className="crumb active">
                      <img src={DealIcon} className="crumb-icon" />
                      Referral Listing
                    </div>
                  </div>
                )}    */}

                {/* {location.pathname === "/investor/referral/listing/referee" && (
                  <div className="breadcrumb-pill">
                  
                    <div
                      className="crumb clickable"
                      onClick={() => navigate("/investor/referrals")}
                    >
                      <img src={InvestorIcon} className="crumb-icon" />
                      Referral Investor
                    </div>
                
                    <span className="crumb-arrow">›</span>
                
                    <div
                      className="crumb clickable"
                      onClick={() => navigate("/investor/details/referrals")}
                    >
                      <img src={InvestorIcon} className="crumb-icon" />
                      Referral Investor Detail
                    </div>
                
                    <span className="crumb-arrow">›</span>
                
                    <div
                      className="crumb clickable"
                      onClick={() => navigate("/investor/referral/listing")}
                    >
                      <img src={DealIcon} className="crumb-icon" />
                      Referral Listing
                    </div>
                
                    <span className="crumb-arrow">›</span>
                
                    <div className="crumb active">
                      <img src={InvestorIcon} className="crumb-icon" />
                      {location.state?.referee?.name || "Referee"}
                    </div>
                
                  </div>
                )} */}

                {/* {location.pathname === "/investor/referral-listing/referee" && (
                  <div className="breadcrumb-pill">
                  
                    <div
                      className="crumb clickable"
                      onClick={() => navigate("/investor/standard")}
                    >
                      <img src={InvestorIcon} className="crumb-icon" />
                       Standard Investor
                    </div>
                
                    <span className="crumb-arrow">›</span>
                
                    <div
                      className="crumb clickable"
                      onClick={() => navigate("/investor/details/individual")}
                    >
                      <img src={InvestorIcon} className="crumb-icon" />
                       Standard Investor Details
                    </div>
                
                    <span className="crumb-arrow">›</span>
                
                    <div
                      className="crumb clickable"
                      onClick={() => navigate("/investor/referral-listing")}
                    >
                      <img src={DealIcon} className="crumb-icon" />
                      Referral Listing
                    </div>
                
                    <span className="crumb-arrow">›</span>
                
                    <div className="crumb active">
                      <img src={InvestorIcon} className="crumb-icon" />
                      {location.state?.name || "Referee"}
                    </div>
                
                  </div>
                )} */}

                {/* {location.pathname.match(/^\/deals\/(present|past|future)\/detail\/\d+$/) && (() => {
                
                  const type = location.pathname.split("/")[2];
                
                  const labelMap = {
                    present: "Present Deals",
                    past: "Past Deals",
                    future: "Future Deals",
                  };
                
                  return (
                    <div className="breadcrumb-pill">
                    
                      <div
                        className="crumb clickable"
                        onClick={() => navigate(`/deals/${type}`)}
                      >
                        <img src={PersonCardIcon} className="crumb-icon" />
                        {labelMap[type]}
                      </div>
                  
                      <span className="crumb-arrow">›</span>
                  
                      <div className="crumb active">
                        <img src={PersonCardIcon} className="crumb-icon" />
                        Deal Detail
                      </div>
                  
                    </div>
                  );
                })()} */}

                {location.pathname === "/investor/standard" ? (
                  <h2 className="nav-title">Standard Investor</h2>
                ) : location.pathname === "/investor/master" ? (
                  <h2 className="nav-title">Master Investor</h2>
                ) : location.pathname === "/investor/referrals" ? (
                  <h2 className="nav-title">Referrals Investor</h2>
                ) : (
                  !isInvestorPage &&
                  !isVendorDetailsPage &&
                  !location.pathname.includes("referee") &&
                  !location.pathname.includes("/payout/repayment/past") &&
                  !location.pathname.includes("/payout/repayment/detail") &&
                  !location.pathname.includes("/payout/earlyrepayment/past") &&
                  !location.pathname.includes("/payout/earlyrepayment/detail") &&                 
                  !location.pathname.match(/^\/vendor\/(assured-vendors|unassured-vendors|blacklisted-vendors)\/[^/]+(\/edit)?$/)
                  && !location.pathname.match(/^\/vendors\/edit\/[^/]+$/)
                  && !location.pathname.match(/^\/vendor\/(assured-vendors|unassured-vendors|blacklisted-vendors)\/[^/]+\/deals(\/.*)?$/)
                  && !location.pathname.includes("/financials")
                  && !location.pathname.match(/^\/deals\/(present|past|future)\/detail\//)
                  && location.pathname !== "/vendors/create"
                  && location.pathname !== "/notification"
                  && location.pathname !== "/profile"
                  && location.pathname !== "/broadcast-center"
                  && location.pathname !== "/broadcast-history"
                  && location.pathname !== "/broadcast-schedule"
                  && location.pathname !== "/broadcast-add-category"
                  && location.pathname !== "/calendar"
                  && location.pathname !== "/deals/create"
                  && location.pathname !== "/permission/useraccess"
                  && (<h2 className="nav-title">{formatTitle(location.pathname)}</h2>)
                )}

                {/* {location.pathname === "/deals/create" && (
                  <div className="breadcrumb-pill">
                  
                    <div
                      className="crumb clickable"
                      onClick={() => navigate("/deals/present")}
                    >
                      <img src={PersonCardIcon} className="crumb-icon" />
                      Present Deals
                    </div>
                
                    <span className="crumb-arrow">›</span>
                
                    <div className="crumb active">
                      <img src={EditIcon} className="crumb-icon" />
                      Create New Deal
                    </div>
                
                  </div>
                )} */}
                

                {/* ----------------no need to copy from below 5 code------------------- */}


                {/* {location.pathname === "/profile" && (
                  <div className="breadcrumb-pill">
                    <div 
                      className="crumb clickable"
                      onClick={() => navigate("/dashboard")}
                    >
                      <img src={DashboardIcon} className="crumb-icon" />
                      Dashboard
                    </div>

                    <span className="crumb-arrow">›</span>

                    <div className="crumb active">
                      <img src={ProfileIcon} className="crumb-icon" />
                      Profile
                    </div>
                  </div>
                )} */}

                {/* {location.pathname === "/broadcast-history" && (
                  <div className="breadcrumb-pill">
                    <div
                      className="crumb clickable"
                      onClick={() => navigate("/dashboard")}
                    >
                      <img src={DashboardIcon} className="crumb-icon" />
                      Dashboard
                    </div>
                                
                    <span className="crumb-arrow">›</span>
                                
                    <div
                      className="crumb clickable"
                      onClick={() => navigate("/broadcast-center")}
                    >
                      <img src={Message} className="crumb-icon" />
                      Broadcast Center
                    </div>
                                
                    <span className="crumb-arrow">›</span>
                                
                    <div className="crumb active">
                      <img src={ScheduleIcon} className="crumb-icon-schedule" />
                      History
                    </div>
                  </div>
                )} */}

                {/* {location.pathname === "/broadcast-schedule" && (
                  <div className="breadcrumb-pill">
                  
                    <div
                      className="crumb clickable"
                      onClick={() => navigate("/dashboard")}
                    >
                      <img src={DashboardIcon} className="crumb-icon" />
                      Dashboard
                    </div>
                                
                    <span className="crumb-arrow">›</span>
                                
                    <div
                      className="crumb clickable"
                      onClick={() => navigate("/broadcast-center")}
                    >
                      <img src={Message} className="crumb-icon" />
                      Broadcast Center
                    </div>
                                
                    <span className="crumb-arrow">›</span>
                                
                    <div className="crumb active">
                      <img src={ScheduleIcon} className="crumb-icon-schedule" />
                      Schedule
                    </div>
                                
                  </div>
                )}

                {location.pathname === "/broadcast-add-category" && (
                  <div className="breadcrumb-pill">              
                    <div
                      className="crumb clickable"
                      onClick={() => navigate("/dashboard")}
                    >
                      <img src={DashboardIcon} className="crumb-icon" />
                      Dashboard
                    </div>
                    <span className="crumb-arrow">›</span>
                    <div
                      className="crumb clickable"
                      onClick={() => navigate("/broadcast-center")}
                    >
                      <img src={Message} className="crumb-icon" />
                      Broadcast Center
                    </div>
                    <span className="crumb-arrow">›</span>
                    <div className="crumb active">
                      <img src={SearchBarIcon} className="crumb-icon-schedule" />
                      Add Category
                    </div>                               
                  </div>
                )}
                
                {location.pathname === "/calendar" && (
                  <div className="breadcrumb-pill">

                    <div
                      className="crumb clickable"
                      onClick={() => navigate("/dashboard")}
                    >
                      <img src={DashboardIcon} className="crumb-icon" />
                      Dashboard
                    </div>

                    <span className="crumb-arrow">›</span>

                    <div className="crumb active">
                      <img src={Calender} className="crumb-icon" />
                      Calendar
                    </div>

                  </div>
                )} */}

            </div>
            
             {/* CENTER SEACRH BAR ON NOTIFICATION PAGE */}
            {location.pathname === "/notification" && (
              <div className="navbar-search-wrapper">
               <div className="navbar-search">
                <img src={Search01BarIcon} className="search-icon" />           
                <input
                  type="text"
                  placeholder="Search here...."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="navbar-search-input"
                />
              </div>
               </div>
            )}

            {/* ===== ICON ROW ===== */}
            <div className="navbar-row">             
                <div className="nav-right">

                  <div className="nav-icons">
                        {(currentPath === "/vendor/assured-vendors"
                            || currentPath === "/vendor/unassured-vendors"
                            || currentPath === "/deals/present"
                            || currentPath === "/permission"
                            || currentPath === "/investor/master") &&
                            <div ref={addBtnRef} className="nav-icon nav-icon-add" onClick={handleAddClick}>
                                <img src={Add} alt="add" className="nav-img" />
                            </div>
                        }

                        <div className={`nav-icon ${currentPath === "/broadcast-center" ? "active-icon" : ""}`}
                            onClick={() => navigate("/broadcast-center")}>
                            <img src={Message} alt="message" className="nav-img" />
                        </div>
                      
                        <div className={`nav-icon ${currentPath.includes("calendar") ? "active-icon" : ""}`}>
                          <Link to="/calendar">
                            <img src={Calender} alt="calendar" className="nav-img" />
                          </Link>
                        </div>
                      
                        <div className={`nav-icon ${currentPath.includes("notification") ? "active-icon" : ""}`}>
                            <Link to="/notification">
                                <img src={Notification} alt="notification" className="nav-img" />
                            </Link>
                        </div>

                  </div>

                  <div className="profile-wrapper">
                      <div 
                        className="profile-box"
                        onClick={() => navigate("/profile")}
                        style={{ cursor: "pointer" }}
                      >
                            <div className="profile-avatar">
                            <img 
                            className="profile-img" 
                            src={getProfileImage(currentUser)}
                            onError={(e) => (e.target.src = defaultAvatar)} 
                            alt="profile" 
                            />
                            </div>
                            <div className="profile-text">
                    <p className="profile-name">{currentUser?.name}</p>
                    <p className="profile-role">{currentUser?.designation}</p>
                            </div>
                      </div>
                  </div>

                </div>
            </div>

        </nav>

        {/* ------ FOR MOBILE AND TABLET ONLY ------- PAGE BAR ------- */}           
        <div className="page-bar">
          <div className="page-bar-content">
            <GlobalBreadcrumb />
            <h2 className="page-title">
             {getPageTitle(location.pathname)}
            </h2>  
          </div>
        </div>

      </>
    );
};

export default Navbar;

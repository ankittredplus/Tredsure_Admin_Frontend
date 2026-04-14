import React, { useEffect, useRef, useState, useContext } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import "./Sidebar.css";
import AuthLogo from "../../assets/images/auth_logo.png";
import ArrowUp from "../../assets/images/arrowup.png";
import ArrowDown from "../../assets/images/arrowdown.png";
import ArrowLine from "../../assets/images/arrowline.png";
import ArrowLineGreen from "../../assets/images/arrowlinegreen.png";
// import Notification from "../../assets/images/dash_notification.png";
// import Calender from "../../assets/images/dash_calander.png";
// import Message from "../../assets/images/dash_msg.png";
import { SidebarData } from "./SidebarData";
import { UserContext } from "../../context/UserContext";
import { hasPermission } from "../../utils/hasPermission";

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
    const { currentUser } = useContext(UserContext);
    const [openMenu, setOpenMenu] = useState(null);
    const navigate = useNavigate();
    const location = useLocation();
    const menuRef = useRef(null);
    const handleToggle = (label) => {
        setOpenMenu(openMenu === label ? null : label);
    };

    useEffect(() => {
      const handleClickOutside = (e) => {
        if (menuRef.current && !menuRef.current.contains(e.target)) {
          setOpen(null);
        }
      };
  
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
      setSidebarOpen(false);
    }, [location.pathname]);

    useEffect(() => {
      const activeMenu = SidebarData.find((item) =>
        item.children?.some((child) =>
          location.pathname.startsWith(child.path)
        )
      );
  
      if (activeMenu) {
        setOpenMenu(activeMenu.label);
      }
    }, [location.pathname]);

    return (
      <div className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        {!currentUser ? (
          <div style={{ padding: "20px", color: "white" }}>Loading...</div>
        ) : (
          <>
            <Link to="/dashboard">
                <div
                    className="sidebar-logo"
                    onClick={() => setSidebarOpen(false)}
                >
                    <img src={AuthLogo} alt="logo" className="sidebar-auth-logo" />
                </div>
            </Link>

            <div className="sidebar-scroll">
                {/* Menu */}
                <ul className="sidebar-menu">
                    {/* MOBILE NAVBAR ICONS */}
                    {/* <li className="mobile-only">
                      <div
                        className="menu-item"
                        onClick={() => {
                          navigate("/broadcast-center");
                          setSidebarOpen(false);
                        }}
                      >
                        <div className="menu-left">
                          <img src={Message} className="menu-icon" />
                          <span className="menu-label">Broadcast</span>
                        </div>
                      </div>
                    </li>
                      
                    <li className="mobile-only">
                      <div
                        className="menu-item"
                        onClick={() => {
                          navigate("/calendar");
                          setSidebarOpen(false);
                        }}
                      >
                        <div className="menu-left">
                          <img src={Calender} className="menu-icon" />
                          <span className="menu-label">Calendar</span>
                        </div>
                      </div>
                    </li>
                      
                    <li className="mobile-only">
                      <div
                        className="menu-item"
                        onClick={() => {
                          navigate("/notification");
                          setSidebarOpen(false);
                        }}
                      >
                        <div className="menu-left">
                          <img src={Notification} className="menu-icon" />
                          <span className="menu-label">Notification</span>
                        </div>
                      </div>
                    </li> */}

                    {SidebarData
  .filter((item) => {
    // Wait until user is ready
    if (!currentUser) return false;

    // Super Admin → full access
    if (currentUser.designation === "Super Admin") return true;

    return hasPermission(currentUser, item.module, "view");
  })
  .map((item, index) => {                     
                        const isActive = 
                        location.pathname === item.path || 
                        (item.children && item.children.some((child) => child.path === location.pathname));
                        return (
                            <li key={index}>
                                <div
                                    className={`menu-item ${isActive ? "active" : ""}`}
                                    onClick={() => {
                                        if (item.path) {
                                            navigate(item.path);
                                            setSidebarOpen(false);
                                        }
                                        if (item.children) handleToggle(item.label);
                                    }}
                                >
                                    <div className="menu-left">
                                        <div className="icon-wrapper">
                                          <img 
                                            src={isActive ? item.activeIcon : item.icon} 
                                            className="menu-icon" 
                                          />
                                        </div>
                                        <span className="menu-label">{item.label}</span>
                                    </div>

                                    {item.children && (
                                        <span className="arrow">
                                            <img
                                                src={openMenu === item.label ? ArrowUp : ArrowDown}
                                                className="arrow-icon"
                                            />
                                        </span>
                                    )}
                                </div>

                                {item.children && openMenu === item.label && (
                                    <ul className="dropdown-sidebar">
                                        {item.children
                                  .filter((child) => {
                                    if (!currentUser) return false;
                                    if (currentUser?.designation === "Super Admin") return true;

                                    return hasPermission(currentUser, item.module, "view", child.subModule);
                                  })
                                  .map((child, i) => (
                                            <li
                                                key={i}
                                                className={`dropdown-item ${location.pathname === child.path ? "active" : ""
                                                    }`}
                                                onClick={() => {
                                                    navigate(child.path);
                                                    setSidebarOpen(false);
                                                }}
                                            >
                                                <img
                                                    src={
                                                        location.pathname === child.path
                                                            ? ArrowLineGreen
                                                            : ArrowLine
                                                    }
                                                    className="arrow-line-icon"
                                                />
                                                <span>{child.label}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </li>
                        );
                    })}
                </ul>
            </div>
          </>
        )}            
        </div>
    );
};

export default Sidebar;

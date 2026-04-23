import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import "./MainLayout.css";
import Navbar from "../Navbar/Navbar";
import Sidebar from "../Sidebar/Sidebar";
import GlobalModalHandler from "@/components/MainLayout/GlobalModalHandler";

const MainLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const vendorDetailPage =
  /^\/vendor\/(assured-vendors|unassured-vendors|blacklisted-vendors)\/\w+(\/.*)?$/;
  const hideSidebar =
  location.pathname.includes("/investor/details") ||
  location.pathname.includes("/investor/referral/details/deals") ||
  location.pathname.includes("/investor/referral/listing") ||
  location.pathname.includes("/investor/listing") ||
  location.pathname.includes("/investor/submission") ||
  location.pathname.includes("/investor/referral-listing")||
  location.pathname.includes("/referee")||
  location.pathname.includes("/vendors/create")||
  location.pathname.includes("/vendors/edit") ||   
  location.pathname.includes("/financials")||
  location.pathname.match(/^\/deals\/(present|past|future)\/(detail|edit)\/\d+$/) ||
  location.pathname.match(/^\/deals\/(present|past|future)\/create$/) ||
  location.pathname.includes("/deals/create") ||
  location.pathname.includes("/payout/repayment/past") ||
  location.pathname.includes("/payout/repayment/detail") ||
  location.pathname.includes("/payout/earlyrepayment/past") ||
  location.pathname.includes("/payout/earlyrepayment/detail") ||
  location.pathname.includes("/permission/useraccess") ||
  vendorDetailPage.test(location.pathname);

  return (
    <div className="min-h-screen bg-[#05060F]">
    
        <div className="flex w-full">
          {!hideSidebar && (
            <div className="w-0 md:w-[220px] xl:w-[260px] shrink-0">
              <Sidebar
                sidebarOpen={sidebarOpen}
                setSidebarOpen={setSidebarOpen}
              />
            </div>
          )}
  
          <div className="flex flex-col flex-1 min-w-0">
            <Navbar setSidebarOpen={setSidebarOpen} />             
            <main
            className="flex-1 overflow-x-auto min-w-0 p-4 md:p-6 lg:p-8"
              onClick={() => {
                if (sidebarOpen) setSidebarOpen(false);
              }}
            >
              <Outlet />
            </main>
          </div>
            
        </div>
  
      <GlobalModalHandler />
    
    </div>
  );
};

export default MainLayout;


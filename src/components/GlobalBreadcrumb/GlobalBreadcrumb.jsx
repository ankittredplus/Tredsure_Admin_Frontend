import "../../breadcrumb.system.css";
import { useState, useEffect, useRef} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import VendorIcon from "../../assets/images/VendorIcon.png";
import EditIcon from "../../assets/images/edit.png";
import InvestorIcon from "../../assets/images/investorIcon.png";
import DealIcon from "../../assets/images/dealicon.png";
import PersonCardIcon from "../../assets/images/personcard.png";
import RepaymentIcon from "../../assets/images/repayment.png";
import LockKeyIcon from "../../assets/images/lockkey.png";

const GlobalBreadcrumb = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname;

  if (location.pathname === "/vendors/create") {
    return (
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
    );
  }
  
  if ( location.pathname.match(/^\/vendor\/(assured-vendors|unassured-vendors|blacklisted-vendors)\/[^/]+$/) ||
    location.pathname.match(/^\/vendors\/edit\/[^/]+$/)) {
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
  }

  if (location.pathname.match(/\/vendor\/(assured-vendors|unassured-vendors|blacklisted-vendors)\/[^/]+\/financials\/\d{4}-\d{2}/) ) {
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
  }

   {/* =====+================== MASTER INVESTOR BREADCRUMBS ===============*/}

  if ( location.pathname === "/investor/details/master" &&
                   location.state?.type === "master"  ) {
    return (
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
    );
  }

  if ( location.pathname === "/investor/details/deals" &&
                   location.state?.type === "master" ) {
    return (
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
    );
  }

  if ( location.pathname === "/investor/listing" &&
                   location.state?.type === "master" ) {
    return (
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
    );
  }

  if (location.pathname === "/investor/details/referrals" ) {
    return (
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
    );
  }

  if (location.pathname === "/investor/referral/details/deals" ) {
    return (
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
    );
  }
  
  if ( location.pathname === "/investor/referral/listing" ) {
    return (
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
    );
  }

  if (location.pathname === "/payout/repayment/past" ) {
    return (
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
    );
  }

  if ( location.pathname === "/payout/repayment/past/detail" ) {
    return (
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
    );
  }
  
  if ( location.pathname === "/payout/repayment/detail") {
    return (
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
    );
  }

  if (location.pathname === "/payout/earlyrepayment/past" ) {
    return (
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
    );
  }
  
  if ( location.pathname === "/payout/earlyrepayment/past/detail" ) {
    return (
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
    );
  }
  
  if (location.pathname === "/payout/earlyrepayment/detail" ) {
    return (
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
    );
  }

  if ( location.pathname === "/permission/useraccess" ) {
    return (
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
    );
  }
  
  if ( location.pathname === "/investor/details/deals" &&
                  location.state?.type !== "master") {
    return (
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
    );
  }

  if (location.pathname.match(/^\/investor\/details\/(individual|company|nri)$/) ) {
    return (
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
    );
  }
  
  if (location.pathname === "/investor/submission" ) {
    return (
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
    );
  }
  
  if (location.pathname === "/investor/referral-listing" ) {
    return (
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
    );
  }

  if ( location.pathname === "/investor/referral/listing/referee") {
    return (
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
    );
  }

    if (location.pathname === "/investor/referral-listing/referee" ) {
    return (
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
    );
  }
  if (location.pathname === "/deals/create" ){
    return (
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
    );
  }

  if (location.pathname.match(/^\/deals\/(present|past|future)\/detail\/\d+$/) ) {
    const type = location.pathname.split("/")[2];                  
    const labelMap = {
      present: "Present Deals",
      past: "Past Deals",
      future: "Future Deals",
    };
    return (
<div className="breadcrumb-pill">
                    
                      {/* Listing */}
                      <div
                        className="crumb clickable"
                        onClick={() => navigate(`/deals/${type}`)}
                      >
                        <img src={PersonCardIcon} className="crumb-icon" />
                        {labelMap[type]}
                      </div>
                  
                      <span className="crumb-arrow">›</span>
                  
                      {/* Detail */}
                      <div className="crumb active">
                        <img src={PersonCardIcon} className="crumb-icon" />
                        Deal Detail
                      </div>
                  
                    </div>
    );
  }
  return null;
};

export default GlobalBreadcrumb;
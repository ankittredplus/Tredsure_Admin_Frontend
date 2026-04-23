import React from "react";
import "./AssuredVendors.css";
import VendorTable from "../../../components/Vendor/VendorTable";

const AssuredVendors = () => {
  return (
    <div className="vendor-page">
      <div className="page-wrapper"> 
      <div className="vendor-table-container">
        <VendorTable />
      </div>
      </div>
    </div>
  );
};

export default AssuredVendors;

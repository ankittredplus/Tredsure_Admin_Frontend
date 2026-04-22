import React from "react";
import "../AssuredVendors/AssuredVendors.css";
import VendorTable from "../../components/Vendor/VendorTable";

const UnassuredVendors = () => {
  return (
  <div className="vendor-page">
    <div className="page-wrapper">
      <div className="vendor-table-container">
        <VendorTable />
      </div>
    </div>
  </div>
  )
};

export default UnassuredVendors;
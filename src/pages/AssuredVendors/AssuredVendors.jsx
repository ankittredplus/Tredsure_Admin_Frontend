import React from "react";
import "./AssuredVendors.css";
import VendorTable from "../../components/Vendor/VendorTable";

const AssuredVendors = () => {
  return (
    <div className="vendor-page">
      <div className="vendor-table-container">
        <VendorTable />
      </div>
    </div>
  );
};

export default AssuredVendors;

import React from "react";
import "../AssuredVendors/AssuredVendors.css";
import VendorTable from "../../components/Vendor/VendorTable";

const UnassuredVendors = () => {
  return (
    <div className="vendor-page">
      <VendorTable />
    </div>
  );
};

export default UnassuredVendors;
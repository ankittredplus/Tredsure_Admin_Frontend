import React from "react";
import "./SecondaryAccountDetails.css";

const SecondaryAccountDetails = () => {
  return (
    <div className="vendor-form-card">
      <h3 className="vendor-form-title">Secondary Account Details</h3>

      <div className="vendor-form-grid">
        <div className="form-group">
          <label>Bank Name *</label>
          <input type="text" placeholder="Bank of India" />
        </div>

        <div className="form-group">
          <label>Account Holder Name *</label>
          <input type="text" placeholder="William John Sharp" />
        </div>

        <div className="form-group">
          <label>Bank Account Number *</label>
          <input type="text" placeholder="201000696127" />
        </div>

        <div className="form-group">
          <label>IFSC Code *</label>
          <input type="text" placeholder="BKID0002007" />
        </div>

        <div className="form-group full">
          <label>Branch *</label>
          <input type="text" placeholder="SHAHIBAG" />
        </div>
      </div>
    </div>
  );
};

export default SecondaryAccountDetails;

import React from "react";
import BankIcon from "../../../assets/images/state.png";
import AccountHolderIcon from "../../../assets/images/account-holder.png";
import AccountNumberIcon from "../../../assets/images/state.png";
import IfscIcon from "../../../assets/images/state.png";
import BranchIcon from "../../../assets/images/state.png";

const PrimaryAccountDetails = ({ formData, setFormData }) => {
  return (
    <div className="vendor-form-card">
      <h3 className="vendor-form-title">Primary Account Details</h3>

      <div className="vendor-form-grid">

{/* Bank Name */}
<div className="form-group">
  <label>Bank Name <span className="required">*</span></label>

  <div className="input-with-icon">
    <img src={BankIcon} alt="icon" />

    <input
      type="text"
      placeholder="Enter Bank Name Here"
      value={formData.primaryBankName || ""}
      onChange={(e) =>
        setFormData({
          ...formData,
          primaryBankName: e.target.value
        })
      }
    />
  </div>
</div>

{/* Account Holder */}
<div className="form-group">
  <label>Account Holder Name <span className="required">*</span></label>

  <div className="input-with-icon">
    <img src={AccountHolderIcon} alt="icon" />

    <input
      type="text"
      placeholder="Enter Account Holder Name Here"
      value={formData.primaryAccountHolder || ""}
      onChange={(e) =>
        setFormData({
          ...formData,
          primaryAccountHolder: e.target.value
        })
      }
    />
  </div>
</div>

{/* Account Number */}
<div className="form-group">
  <label>Bank Account Number <span className="required">*</span></label>

  <div className="input-with-icon">
    <img src={AccountNumberIcon} alt="icon" />

    <input
      type="text"
      placeholder="Enter Bank Account Number Here"
      value={formData.primaryAccountNumber || ""}
      onChange={(e) =>
        setFormData({
          ...formData,
          primaryAccountNumber: e.target.value.replace(/\D/g, "").slice(0, 18)
        })
      }
    />
  </div>
</div>

{/* IFSC */}
<div className="form-group">
  <label>IFSC Code <span className="required">*</span></label>

  <div className="input-with-icon">
    <img src={IfscIcon} alt="icon" />

    <input
      type="text"
      placeholder="Enter IFSC Code Here"
      value={formData.primaryIFSC || ""}
      onChange={(e) =>
        setFormData({
          ...formData,
          primaryIFSC: e.target.value.toUpperCase().slice(0, 11)
        })
      }
    />
  </div>
</div>

{/* Branch */}
<div className="form-group full">
  <label>Branch <span className="required">*</span></label>

  <div className="input-with-icon">
    <img src={BranchIcon} alt="icon" />

    <input
      type="text"
      placeholder="Enter Branch Here"
      value={formData.primaryBranch || ""}
      onChange={(e) =>
        setFormData({
          ...formData,
          primaryBranch: e.target.value
        })
      }
    />
  </div>
</div>

      </div>
    </div>
  );
};

export default PrimaryAccountDetails;
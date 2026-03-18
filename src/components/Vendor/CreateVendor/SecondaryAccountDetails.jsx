import React from "react";
import BankIcon from "../../../assets/images/state.png";
import AccountHolderIcon from "../../../assets/images/account-holder.png";
import AccountNumberIcon from "../../../assets/images/state.png";
import IfscIcon from "../../../assets/images/state.png";
import BranchIcon from "../../../assets/images/state.png";

const SecondaryAccountDetails = ({ formData, setFormData }) => {
  return (
    <div className="vendor-form-card">
      <h3 className="vendor-form-title">Secondary Account Details</h3>

      <div className="vendor-form-grid">

{/* Bank Name */}
<div className="form-group">
  <label>Bank Name <span className="required">*</span></label>

  <div className="input-with-icon">
    <img src={BankIcon} alt="icon" />

    <input
      type="text"
      placeholder="Enter Bank Name Here"
      value={formData.secondaryBankName || ""}
      onChange={(e) =>
        setFormData({
          ...formData,
          secondaryBankName: e.target.value
        })
      }
    />
  </div>
</div>

{/* Account Holder Name */}
<div className="form-group">
  <label>Account Holder Name <span className="required">*</span></label>

  <div className="input-with-icon">
    <img src={AccountHolderIcon} alt="icon" />

    <input
      type="text"
      placeholder="Enter Account Holder Name Here"
      value={formData.secondaryAccountHolder || ""}
      onChange={(e) =>
        setFormData({
          ...formData,
          secondaryAccountHolder: e.target.value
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
      value={formData.secondaryAccountNumber || ""}
      onChange={(e) =>
        setFormData({
          ...formData,
          secondaryAccountNumber: e.target.value.replace(/\D/g, "").slice(0, 18)
        })
      }
    />
  </div>
</div>

{/* IFSC Code */}
<div className="form-group">
  <label>IFSC Code <span className="required">*</span></label>

  <div className="input-with-icon">
    <img src={IfscIcon} alt="icon" />

    <input
      type="text"
      placeholder="Enter IFSC Code Here"
      value={formData.secondaryIFSC || ""}
      onChange={(e) =>
        setFormData({
          ...formData,
          secondaryIFSC: e.target.value.toUpperCase().slice(0, 11)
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
      value={formData.secondaryBranch || ""}
      onChange={(e) =>
        setFormData({
          ...formData,
          secondaryBranch: e.target.value
        })
      }
    />
  </div>
</div>

      </div>
    </div>
  );
};

export default SecondaryAccountDetails;
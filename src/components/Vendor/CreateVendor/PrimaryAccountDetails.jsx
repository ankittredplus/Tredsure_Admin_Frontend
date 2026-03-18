import React from "react";
import BankIcon from "../../../assets/images/state.png";
import AccountHolderIcon from "../../../assets/images/account-holder.png";
import AccountNumberIcon from "../../../assets/images/state.png";
import IfscIcon from "../../../assets/images/state.png";
import BranchIcon from "../../../assets/images/state.png";

const PrimaryAccountDetails = ({ formData, setFormData, errors, setErrors }) => {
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
      className={errors.primaryBankName ? "input-error" : ""}
      onChange={(e) => {
        setFormData({
          ...formData,
          primaryBankName: e.target.value
        });

        setErrors((prev) => ({
          ...prev,
          primaryBankName: ""
        }));
      }}
    />
  </div>

  {errors.primaryBankName && (
    <small className="error">{errors.primaryBankName}</small>
  )}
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
      className={errors.primaryAccountHolder ? "input-error" : ""}
      onChange={(e) => {
        setFormData({
          ...formData,
          primaryAccountHolder: e.target.value
        });

        setErrors((prev) => ({
          ...prev,
          primaryAccountHolder: ""
        }));
      }}
    />
  </div>

  {errors.primaryAccountHolder && (
    <small className="error">{errors.primaryAccountHolder}</small>
  )}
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
      className={errors.primaryAccountNumber ? "input-error" : ""}
      onChange={(e) => {
        const value = e.target.value.replace(/\D/g, "").slice(0, 18);

        setFormData({
          ...formData,
          primaryAccountNumber: value
        });

        setErrors((prev) => ({
          ...prev,
          primaryAccountNumber:
            value.length < 9 ? "Enter valid account number" : ""
        }));
      }}
    />
  </div>

  {errors.primaryAccountNumber && (
    <small className="error">{errors.primaryAccountNumber}</small>
  )}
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
      className={errors.primaryIFSC ? "input-error" : ""}
      onChange={(e) => {
        const value = e.target.value.toUpperCase().slice(0, 11);

        setFormData({
          ...formData,
          primaryIFSC: value
        });

        const ifscRegex = /^[A-Z]{4}0[A-Z0-9]{6}$/;

        setErrors((prev) => ({
          ...prev,
          primaryIFSC:
            value.length === 11 && !ifscRegex.test(value)
              ? "Enter valid IFSC code"
              : ""
        }));
      }}
    />
  </div>

  {errors.primaryIFSC && (
    <small className="error">{errors.primaryIFSC}</small>
  )}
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
      className={errors.primaryBranch ? "input-error" : ""}
      onChange={(e) => {
        setFormData({
          ...formData,
          primaryBranch: e.target.value
        });

        setErrors((prev) => ({
          ...prev,
          primaryBranch: ""
        }));
      }}
    />
  </div>

  {errors.primaryBranch && (
    <small className="error">{errors.primaryBranch}</small>
  )}
</div>

      </div>
    </div>
  );
};

export default PrimaryAccountDetails;
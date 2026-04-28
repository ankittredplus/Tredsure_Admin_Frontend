import React from "react";
import BankIcon from "../../../assets/images/state.png";
import AccountHolderIcon from "../../../assets/images/account-holder.png";
import AccountNumberIcon from "../../../assets/images/state.png";
import IfscIcon from "../../../assets/images/state.png";
import BranchIcon from "../../../assets/images/state.png";

const SecondaryAccountDetails = ({ formData, setFormData, errors, setErrors }) => {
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
              className={errors.secondaryBankName ? "input-error" : ""}
              onChange={(e) => {
                setFormData({
                  ...formData,
                  secondaryBankName: e.target.value
                });

                setErrors((prev) => ({
                  ...prev,
                  secondaryBankName: ""
                }));
              }}
            />
          </div>

          {errors.secondaryBankName && (
            <small className="error">{errors.secondaryBankName}</small>
          )}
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
              className={errors.secondaryAccountHolder ? "input-error" : ""}
              onChange={(e) => {
                setFormData({
                  ...formData,
                  secondaryAccountHolder: e.target.value
                });

                setErrors((prev) => ({
                  ...prev,
                  secondaryAccountHolder: ""
                }));
              }}
            />
          </div>

          {errors.secondaryAccountHolder && (
            <small className="error">{errors.secondaryAccountHolder}</small>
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
              value={formData.secondaryAccountNumber || ""}
              className={errors.secondaryAccountNumber ? "input-error" : ""}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, "").slice(0, 18);

                setFormData({
                  ...formData,
                  secondaryAccountNumber: value
                });

                setErrors((prev) => ({
                  ...prev,
                  secondaryAccountNumber:
                    value.length < 9 ? "Enter valid account number" : ""
                }));
              }}
            />
          </div>

          {errors.secondaryAccountNumber && (
            <small className="error">{errors.secondaryAccountNumber}</small>
          )}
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
              className={errors.secondaryIFSC ? "input-error" : ""}
              onChange={(e) => {
                const value = e.target.value.toUpperCase().slice(0, 11);

                setFormData({
                  ...formData,
                  secondaryIFSC: value
                });

                const ifscRegex = /^[A-Z]{4}0[A-Z0-9]{6}$/;

                setErrors((prev) => ({
                  ...prev,
                  secondaryIFSC:
                    value.length === 11 && !ifscRegex.test(value)
                      ? "Enter valid IFSC code"
                      : ""
                }));
              }}
            />
          </div>

          {errors.secondaryIFSC && (
            <small className="error">{errors.secondaryIFSC}</small>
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
              value={formData.secondaryBranch || ""}
              className={errors.secondaryBranch ? "input-error" : ""}
              onChange={(e) => {
                setFormData({
                  ...formData,
                  secondaryBranch: e.target.value
                });

                setErrors((prev) => ({
                  ...prev,
                  secondaryBranch: ""
                }));
              }}
            />
          </div>

          {errors.secondaryBranch && (
            <small className="error">{errors.secondaryBranch}</small>
          )}
        </div>

      </div>
    </div>
  );
};

export default SecondaryAccountDetails;
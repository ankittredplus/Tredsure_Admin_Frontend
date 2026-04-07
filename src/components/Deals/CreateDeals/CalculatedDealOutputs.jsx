import React, { useEffect } from "react";
import "../../Vendor/CreateVendor/BusinessInformation.css";
import UploadIcon from "../../../assets/images/upload.png";
import CalendarIcon from "../../../assets/images/calendarcreate.png";

const CalculatedDealOutputs = ({ formData, setFormData, errors, setErrors }) => {

  // 🔥 Auto calculate repayment date
  useEffect(() => {
    if (formData.dealStartDate && formData.dealDays) {
      const start = new Date(formData.dealStartDate);
      const result = new Date(start);
      result.setDate(result.getDate() + Number(formData.dealDays));

      const formatted = result.toISOString().split("T")[0];

      setFormData((prev) => ({
        ...prev,
        repaymentDate: formatted,
      }));
    }
  }, [formData.dealStartDate, formData.dealDays]);

  return (
    <div className="vendor-form-card">
      <h3 className="vendor-form-title" style={{ fontSize: "22px" }}>Calculated Deal Outputs</h3>
      <div className="vendor-form-grid">

        {/* Date of Repayment */}
        <div className="form-group">
          <label>
            Date of Repayment <span className="required">*</span>
          </label>

          <div className="input-with-icon">
            <img src={CalendarIcon} alt="icon" />

            <input
              type="date"
              value={formData.repaymentDate || ""}
              disabled
            />
          </div>

          {errors.repaymentDate && (
            <small className="error">{errors.repaymentDate}</small>
          )}
        </div>

        {/* Gross Amount */}
        <div className="form-group">
          <label>Gross Amount <span className="required">*</span></label>
          <div className="input-with-icon">
            <img src={UploadIcon} alt="icon" />
            <input
              type="number"
              className={errors.grossAmount ? "input-error" : ""}
              placeholder="Enter Gross Amount Here"
              value={formData.grossAmount || ""}
            />
          </div>
          {errors.grossAmount && <small className="error">{errors.grossAmount}</small>}
        </div>

        {/* Net Amount */}
        <div className="form-group">
          <label>Net Amount <span className="required">*</span></label>
          <div className="input-with-icon">
            <img src={UploadIcon} alt="icon" />
            <input
              type="number"
              className={errors.netAmount ? "input-error" : ""}
              placeholder="Enter Net Amount Here"
              value={formData.netAmount || ""}
            />
          </div>
          {errors.netAmount && <small className="error">{errors.netAmount}</small>}
        </div>

        {/* Platform Fees With refrrals*/}
        <div className="form-group">
          <label>Exp. Platform Fees <span className="required">*</span></label>
          <div className="input-with-icon">
            <img src={UploadIcon} alt="icon" />
            <input
              type="number"
              className={errors.platformFees ? "input-error" : ""}
              placeholder="Enter Platform Fees Here"
              value={formData.platformFees || ""}
            />
          </div>
          {errors.platformFees && <small className="error">{errors.platformFees}</small>}
        </div>

        {/* Platform Fees Without refrrals*/}
        <div className="form-group">
          <label>Exp. Platform Fees (without referrals) <span className="required">*</span></label>
          <div className="input-with-icon">
            <img src={UploadIcon} alt="icon" />
            <input
              type="number"
              className={errors.platformFeesWithoutReferrals ? "input-error" : ""}
              placeholder="Enter Platform Fees Here"
              value={formData.platformFeesWithoutReferrals || ""}
            />
          </div>
          {errors.platformFeesWithoutReferrals && <small className="error">{errors.platformFeesWithoutReferrals}</small>}
        </div>

        {/* Referral Commission */}
        <div className="form-group">
          <label>Exp. Referral Commission <span className="required">*</span></label>
          <div className="input-with-icon">
            <img src={UploadIcon} alt="icon" />
            <input
              type="number"
              className={errors.referralCommission ? "input-error" : ""}
              placeholder="Enter Referral Commission Here"
              value={formData.referralCommission || ""}              
            />
          </div>
          {errors.referralCommission && <small className="error">{errors.referralCommission}</small>}
        </div>

        {/* Vendor Payable */}
        <div className="form-group">
          <label>Vendor Payable <span className="required">*</span></label>
          <div className="input-with-icon">
            <img src={UploadIcon} alt="icon" />
            <input
              type="number"
              className={errors.vendorPayable ? "input-error" : ""}
              placeholder="Enter Payable Amount Here"
              value={formData.vendorPayable || ""}            
            />
          </div>
          {errors.vendorPayable && <small className="error">{errors.vendorPayable}</small>}
        </div>

      </div>
    </div>
  );
};

export default CalculatedDealOutputs;
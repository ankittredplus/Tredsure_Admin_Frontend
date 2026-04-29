import React, { useEffect } from "react";
import "../../Vendor/CreateVendor/BusinessInformation.css";
import UploadIcon from "../../../assets/images/upload.png";
import CalendarIcon from "../../../assets/images/calendarcreate.png";

const CalculatedDealOutputs = ({ formData, setFormData }) => {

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

        </div>

        {/* Gross Amount */}
        <div className="form-group">
          <label>Gross Amount <span className="required">*</span></label>
          <div className="input-with-icon">
            <img src={UploadIcon} alt="icon" />
            <input
              type="number"
              placeholder="—"
              value={formData.grossAmount || ""}
              disabled
            />
          </div>
        </div>

        {/* Net Amount */}
        <div className="form-group">
          <label>Net Amount <span className="required">*</span></label>
          <div className="input-with-icon">
            <img src={UploadIcon} alt="icon" />
            <input
              type="number"
              placeholder="—"
              value={formData.netAmount || ""}
              disabled
            />
          </div>
        </div>

        {/* Platform Fees With refrrals*/}
        <div className="form-group">
          <label>Exp. Platform Fees <span className="required">*</span></label>
          <div className="input-with-icon">
            <img src={UploadIcon} alt="icon" />
            <input
              type="number"
              placeholder="—"
              value={formData.platformFees || ""}
              disabled
            />
          </div>
        </div>

        {/* Platform Fees Without refrrals*/}
        <div className="form-group">
          <label>Exp. Platform Fees (without referrals) <span className="required">*</span></label>
          <div className="input-with-icon">
            <img src={UploadIcon} alt="icon" />
            <input
              type="number"
              placeholder="—"
              value={formData.platformFeesWithoutReferrals || ""}
              disabled
            />
          </div>
        </div>

        {/* Referral Commission */}
        <div className="form-group">
          <label>Exp. Referral Commission <span className="required">*</span></label>
          <div className="input-with-icon">
            <img src={UploadIcon} alt="icon" />
            <input
              type="number"
              placeholder="—"
              value={formData.referralCommission || ""}   
              disabled           
            />
          </div>
        </div>

        {/* Vendor Payable */}
        <div className="form-group">
          <label>Vendor Payable <span className="required">*</span></label>
          <div className="input-with-icon">
            <img src={UploadIcon} alt="icon" />
            <input
              type="number"
              placeholder="—"
              value={formData.vendorPayable || ""}
              disabled            
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default CalculatedDealOutputs;
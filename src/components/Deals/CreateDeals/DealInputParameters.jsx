import React, { useState, useEffect } from "react";
import "../../Vendor/CreateVendor/BusinessInformation.css";
import "../Deal.css";
import UploadIcon from "../../../assets/images/upload.png";
import BusinessNameIcon from "../../../assets/images/business-name.png";
import ReusableDropdown from "../../../components/common/ReusableDropdown/ReusableDropdown";
import CalendarIcon from "../../../assets/images/calendarcreate.png";
import AmountIcon from "../../../assets/images/amount.png";
import PercentIcon from "../../../assets/images/percent.png";
import DaysIcon from "../../../assets/images/days.png";
import InvoiceIcon from "../../../assets/images/invoice.png";

const DealInputParameters = ({ formData, setFormData, errors, setErrors }) => {

  const [vendorOptionsState, setVendorOptionsState] = useState([
    { label: "Apex FinCorp Solutions", value: "Apex FinCorp Solutions" },
    { label: "BlueWave Trading Pvt Ltd", value: "BlueWave Trading Pvt Ltd" },
    { label: "Zenith Capital Services", value: "Zenith Capital Services" },
    { label: "Orbit Enterprises", value: "Orbit Enterprises" },
    { label: "Vertex Financial Group", value: "Vertex Financial Group" },
  ]);
  const getTodayLocal = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };
  const localDate = getTodayLocal();
  useEffect(() => {
    if (formData.vendor) {
      setVendorOptionsState((prev) => {
        const exists = prev.some((opt) => opt.value === formData.vendor);
        if (!exists) {
          return [...prev, { label: formData.vendor, value: formData.vendor }];
        }
        return prev;
      });
    }
  }, [formData.vendor]);
  return (
    <div className="vendor-form-card">
      <h3 className="vendor-form-title" style={{ fontSize: "22px" }}>Deal Input Parameters</h3>
      <div className="vendor-form-grid">

        {/* Vendor Name */}
        <div className="form-group">
          <label>
            Vendor Name <span className="required">*</span>
          </label>

          <div className="input-with-icon">
            <img src={BusinessNameIcon} alt="icon" />

            <ReusableDropdown
              value={formData.vendor}
              options={vendorOptionsState}
              placeholder="Select vendor"
              onChange={(val) => {
                setFormData({
                  ...formData,
                  vendor: val,
                });

                setErrors((prev) => ({
                  ...prev,
                  vendor: "",
                }));
              }}
              className={errors.vendor ? "rd-error" : ""}
              addOptionLabel="Add Vendor"
              onAddOptionClick={(newVal) => {
                const newOption = { label: newVal, value: newVal };

                setVendorOptionsState((prev) => [...prev, newOption]);

                setFormData({
                  ...formData,
                  vendor: newVal,
                });
              }}
            />
          </div>

          {errors.vendor && (
            <small className="error">{errors.vendor}</small>
          )}
        </div>

        {/* Deal Start Date */}
        <div className="form-group">
          <label>
            Deal Start Date <span className="required">*</span>
          </label>

          <div className="input-with-icon">
            <img src={CalendarIcon} alt="icon" />

            <input
              type="date"
              min={localDate}
              className={errors.dealStartDate ? "input-error" : ""}
              value={formData.dealStartDate || ""}
              onClick={(e) => e.target.value = null}
              onChange={(e) => {
                const selectedDate = e.target.value;
                const today = getTodayLocal();

                // allow selecting but show error if invalid
                if (selectedDate < today) {
                  setErrors((prev) => ({
                    ...prev,
                    dealStartDate: "Date cannot be in the past",
                  }));
                } else {
                  setErrors((prev) => ({
                    ...prev,
                    dealStartDate: "",
                  }));
                }

                setFormData({
                  ...formData,
                  dealStartDate: selectedDate,
                });
              }}
              onBlur={(e) => {
                if (!e.target.value) {
                  setErrors((prev) => ({
                    ...prev,
                    dealStartDate: "This field is required",
                  }));
                }
              }}
            />
          </div>

          {errors.dealStartDate && (
            <small className="error">{errors.dealStartDate}</small>
          )}
        </div>

        <div className="form-group">
          <label>Deal Amount <span className="required">*</span></label>
          <div className="input-with-icon">
            <img src={AmountIcon} alt="icon" />
            <input
              type="number"
              min={300000}
              className={errors.dealAmount ? "input-error" : ""}
              placeholder="Enter Deal Amount Here"
              value={formData.dealAmount || ""}
              onChange={(e) => {
                const val = e.target.value;
                setFormData({ ...formData, dealAmount: val });
                if (val && Number(val) < 300000) {
                  setErrors((prev) => ({
                    ...prev,
                    dealAmount: "Minimum amount should be 3,00,000",
                  }));
                } else {
                  setErrors((prev) => ({
                    ...prev,
                    dealAmount: "",
                  }));
                }
              }}
              onBlur={(e) => {
                if (!e.target.value) {
                  setErrors((prev) => ({ ...prev, dealAmount: "This field is required" }));
                }
              }}
            />
          </div>
          {errors.dealAmount && <small className="error">{errors.dealAmount}</small>}
        </div>

        <div className="form-group">
          <label>Net Yield (%) <span className="required">*</span></label>
          <div className="input-with-icon">
            <img src={PercentIcon} alt="icon" />
            <input
              type="number"
              className={errors.netYield ? "input-error" : ""}
              placeholder="Enter Net Yield Here"
              value={formData.netYield || ""}
              onChange={(e) => {
                const val = e.target.value;
                setFormData({ ...formData, netYield: val });

                setErrors((prev) => ({
                  ...prev,
                  netYield: "",
                  grossYield: "", // reset cross validation
                }));
              }}
              onBlur={(e) => {
                if (!e.target.value) {
                  setErrors((prev) => ({ ...prev, netYield: "This field is required" }));
                }
              }}
            />
          </div>
          {errors.netYield && <small className="error">{errors.netYield}</small>}
        </div>

        <div className="form-group">
          <label>Gross Yield (%) <span className="required">*</span></label>
          <div className="input-with-icon">
            <img src={PercentIcon} alt="icon" />
            <input
              type="number"
              className={errors.grossYield ? "input-error" : ""}
              placeholder="Enter Gross Yield Here"
              value={formData.grossYield || ""}
              onChange={(e) => {
                const val = e.target.value;

                setFormData({ ...formData, grossYield: val });

                // 🔥 Cross validation
                if (formData.netYield && Number(val) <= Number(formData.netYield)) {
                  setErrors((prev) => ({
                    ...prev,
                    grossYield: "Enter Gross Yield greater than Net Yield",
                  }));
                } else {
                  setErrors((prev) => ({
                    ...prev,
                    grossYield: "",
                  }));
                }
              }}
              onBlur={(e) => {
                if (!e.target.value) {
                  setErrors((prev) => ({ ...prev, grossYield: "This field is required" }));
                }
              }}
            />
          </div>
          {errors.grossYield && <small className="error">{errors.grossYield}</small>}
        </div>

        <div className="form-group">
          <label>Referred Yield (%) <span className="required">*</span></label>
          <div className="input-with-icon">
            <img src={PercentIcon} alt="icon" />
            <input
              type="number"
              className={errors.referredYield ? "input-error" : ""}
              placeholder="Enter Referred Yield Here"
              value={formData.referredYield || ""}
              onChange={(e) => {
                setFormData({ ...formData, referredYield: e.target.value });
                setErrors((prev) => ({ ...prev, referredYield: "" }));
              }}
              onBlur={(e) => {
                if (!e.target.value) {
                  setErrors((prev) => ({ ...prev, referredYield: "This field is required" }));
                }
              }}
            />
          </div>
          {errors.referredYield && <small className="error">{errors.referredYield}</small>}
        </div>

        <div className="form-group">
          <label>Deal Days <span className="required">*</span></label>
          <div className="input-with-icon">
            <img src={DaysIcon} alt="icon" />
            <input
              type="number"
              className={errors.dealDays ? "input-error" : ""}
              placeholder="Enter Deal Days Here"
              value={formData.dealDays || ""}
              onChange={(e) => {
                setFormData({ ...formData, dealDays: e.target.value });
                setErrors((prev) => ({ ...prev, dealDays: "" }));
              }}
              onBlur={(e) => {
                if (!e.target.value) {
                  setErrors((prev) => ({ ...prev, dealDays: "This field is required" }));
                }
              }}
            />
          </div>
          {errors.dealDays && <small className="error">{errors.dealDays}</small>}
        </div>

        <div className="form-group">
          <label>Invoice No. <span className="required">*</span></label>
          <div className="input-with-icon">
            <img src={InvoiceIcon} alt="icon" />
            <input
              type="text"
              className={errors.invoiceNo ? "input-error" : ""}
              placeholder="Enter Invoice Number Here"
              value={formData.invoiceNo || ""}
              onChange={(e) => {
                setFormData({ ...formData, invoiceNo: e.target.value });
                setErrors((prev) => ({ ...prev, invoiceNo: "" }));
              }}
              onBlur={(e) => {
                if (!e.target.value) {
                  setErrors((prev) => ({ ...prev, invoiceNo: "This field is required" }));
                }
              }}
            />
          </div>
          {errors.invoiceNo && <small className="error">{errors.invoiceNo}</small>}
        </div>

        <div className="form-group">
          <label>Invoice Issued By <span className="required">*</span></label>
          <div className="input-with-icon">
            <img src={InvoiceIcon} alt="icon" />
            <input
              type="text"
              className={errors.invoiceIssuedBy ? "input-error" : ""}
              placeholder="Enter Issuer Name Here"
              value={formData.invoiceIssuedBy || ""}
              onChange={(e) => {
                setFormData({ ...formData, invoiceIssuedBy: e.target.value });
                setErrors((prev) => ({ ...prev, invoiceIssuedBy: "" }));
              }}
              onBlur={(e) => {
                if (!e.target.value) {
                  setErrors((prev) => ({
                    ...prev,
                    invoiceIssuedBy: "This field is required",
                  }));
                }
              }}
            />
          </div>
          {errors.invoiceIssuedBy && (
            <small className="error">{errors.invoiceIssuedBy}</small>
          )}
        </div>

        <div className="form-group">
          <span className="field-label">
            <span style={{ color: "#16F28A"}}>Upload Invoice</span>
            <span className="required" >*</span>
          </span>

          <label className={`upload-label ${errors.invoiceFile ? "input-error" : ""}`}>
            <img src={UploadIcon} alt="icon" />
            <span className="upload-text" style={{ color: formData.invoiceFile?.name ? "#ffffff" : "#aaaaaa" }}>
              {formData.invoiceFile?.name || "Drop invoice here"}
            </span>

            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              hidden
              onChange={(e) => {
                const file = e.target.files[0];

                if (file && file.size > 2 * 1024 * 1024) {
                  setErrors((prev) => ({
                    ...prev,
                    invoiceFile: "File must be less than 2MB",
                  }));
                  return;
                }

                setFormData({
                  ...formData,
                  invoiceFile: file,
                });

                setErrors((prev) => ({
                  ...prev,
                  invoiceFile: "",
                }));
              }}
            />
          </label>

          {errors.invoiceFile && (
            <small className="error">{errors.invoiceFile}</small>
          )}
        </div>

      </div>
    </div>
  );
};

export default DealInputParameters;
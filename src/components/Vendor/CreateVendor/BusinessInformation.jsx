import React, { useState } from "react";
import "./BusinessInformation.css";

const INDUSTRY_OPTIONS = [
  "Information Technology (IT)",
  "FinTech",
  "Logistics & Transportation",
  "Healthcare & Pharmaceuticals",
];

const BUSINESS_TYPES = [
  "Sole Proprietorship",
  "Partnership Firm",
  "Public Limited Company",
  "Limited Liability Partnership (LLP)",
  "One Person Company (OPC)",
];

const BusinessInformation = () => {
  const [industry, setIndustry] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [errors, setErrors] = useState({});
  const [openIndustry, setOpenIndustry] = useState(false);
  const validateLogo = (file) => {
    if (!file) return;
    const allowedTypes = ["image/png", "image/jpeg", "application/pdf"];
    if (!allowedTypes.includes(file.type)) {
      setErrors((p) => ({ ...p, logo: "Only JPG, PNG or PDF allowed" }));
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setErrors((p) => ({ ...p, logo: "Max size 2MB" }));
      return;
    }
    setErrors((p) => ({ ...p, logo: "" }));
  };

  const validateName = (value) => {
    const regex = /^[a-zA-Z\s.&]+$/;
    setErrors((p) => ({
      ...p,
      name: regex.test(value) ? "" : "Only letters allowed",
    }));
  };

  return (
    <div className="vendor-form-card">
      <h3 className="vendor-form-title">Business Information</h3>

      <div className="vendor-form-grid">
        {/* Business Logo */}
        <div className="form-group address-group">
          <label>
            Business Logo <span className="required">*</span>
          </label>

          <label className="upload-box">
            Drop logo here (JPG, PNG, PDF)
            <input
              type="file"
              hidden
              onChange={(e) => validateLogo(e.target.files[0])}
            />
          </label>
          {errors.logo && <small className="error">{errors.logo}</small>}
        </div>

        {/* Business Name */}
        <div className="form-group">
          <label>
            Business Name <span className="required">*</span>
          </label>
          <input
            type="text"
            placeholder="Enter business name here"
            onChange={(e) => validateName(e.target.value)}
          />
          {errors.name && <small className="error">{errors.name}</small>}
        </div>

        {/* Industry Type */}
        <div className="form-group">
          <label>
            Industry Type <span className="required">*</span>
          </label>
<div className="custom-select">
  <div
    className="select-box"
    onClick={() => setOpenIndustry(!openIndustry)}
  >
    {industry || "Select industry type"}
    <span className="arrow">⌄</span>
  </div>

  {openIndustry && (
    <div className="dropdown-menu">
      {INDUSTRY_OPTIONS.map((opt) => (
        <div
          key={opt}
          className={`dropdown-item ${industry === opt ? "active" : ""}`}
          onClick={() => {
            setIndustry(opt);
            setOpenIndustry(false);
          }}
        >
          {opt}
          <span className="radio" />
        </div>
      ))}
    </div>
  )}
</div>
        </div>

        {/* Business Type */}
        <div className="form-group">
          <label>
            Business Type <span className="required">*</span>
          </label>
         <select
  value={businessType}
  onChange={(e) => setBusinessType(e.target.value)}
  className={businessType === "" ? "placeholder" : ""}
>
            <option value="" disabled>
              Select business type
            </option>
            {BUSINESS_TYPES.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Founded On */}
        <div className="form-group">
          <label>
            Founded On <span className="required">*</span>
          </label>
          <input type="date" required />
        </div>

        {/* City */}
        <div className="form-group">
          <label>
            City <span className="required">*</span>
          </label>
          <input type="text" placeholder="Enter city name" />
        </div>

        {/* State */}
        <div className="form-group">
          <label>
            State <span className="required">*</span>
          </label>
          <input type="text" placeholder="Enter state name" />
        </div>

        {/* Website */}
        <div className="form-group">
          <label>
            Website <span className="required">*</span>
          </label>
          <input type="url" placeholder="Enter official website URL" />
        </div>

        {/* Pincode */}
        <div className="form-group">
          <label>
            Pincode <span className="required">*</span>
          </label>
          <input type="text" maxLength={6} placeholder="Enter pincode" />
        </div>

        {/* Tredsure Score */}
        <div className="form-group">
          <label>
            Tredsure Score <span className="required">*</span>
          </label>
          <input
            type="number"
            min="0"
            max="10"
            placeholder="Enter score (0-10)"
          />
        </div>

        {/* Address */}
        <div className="form-group">
          <label>
            Registered Business Address <span className="required">*</span>
          </label>
          <textarea
            rows="3"
            placeholder="Enter your registered business address here"
          />
        </div>
      </div>
    </div>
  );
};

export default BusinessInformation;
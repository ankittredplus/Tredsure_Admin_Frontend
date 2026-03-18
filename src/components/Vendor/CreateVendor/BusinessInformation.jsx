import React, { useState, useRef, useEffect } from "react";
import "./BusinessInformation.css";
import UploadIcon from "../../../assets/images/upload.png";
import BusinessNameIcon from "../../../assets/images/business-name.png";
import BusinessTypeIcon from "../../../assets/images/business-type.png";
import IndustryTypeIcon from "../../../assets/images/industry-type.png";
import CalendarIcon from "../../../assets/images/calendarcreate.png";
import CityIcon from "../../../assets/images/city.png";
import StateIcon from "../../../assets/images/state.png";
import WebsiteIcon from "../../../assets/images/website.png";
import PincodeIcon from "../../../assets/images/pincode.png";
import ScoreIcon from "../../../assets/images/score.png";
import AddressIcon from "../../../assets/images/address.png";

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
  const [errors, setErrors] = useState({});
  const [openIndustry, setOpenIndustry] = useState(false);
  const [formData, setFormData] = useState({
  businessName: "",
  industry: "",
  businessType: "",
  foundedOn: "",
  city: "",
  state: "",
  website: "",
  pincode: "",
  score: "",
  address: "",
});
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
<div className="form-group">
  <span className="field-label">
    Business Logo <span className="required">*</span>
  </span>

<label className="upload-label">
  <img src={UploadIcon} alt="upload" />
  <span>Drop logo here</span>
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
<div className="input-with-icon">
  <img src={BusinessNameIcon} alt="icon" />
  <input
    type="text"
    placeholder="Enter business name here"
    value={formData.businessName}
    onChange={(e) => {
      setFormData({
        ...formData,
        businessName: e.target.value
      });
      validateName(e.target.value);
    }}
  />
</div>
          {errors.name && <small className="error">{errors.name}</small>}
        </div>


{/* Industry Type */}
<div className="form-group">
  <label>
    Industry Type <span className="required">*</span>
  </label>

  <div className="custom-select">
    <div className="input-with-icon">
      <img src={IndustryTypeIcon} alt="icon" />

      <div
        className="select-box"
        onClick={() => setOpenIndustry(!openIndustry)}
      >
        {formData.industry || "Select industry type"}
        <span className="arrow">⌄</span>
      </div>
    </div>

    {openIndustry && (
      <div className="dropdown-menu">
        {INDUSTRY_OPTIONS.map((opt) => (
          <div
            key={opt}
            className={`dropdown-item ${
              formData.industry === opt ? "active" : ""
            }`}
            onClick={() => {
              setFormData({
                ...formData,
                industry: opt,
              });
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

  <div className="input-with-icon">
    <img src={BusinessTypeIcon} alt="icon" />

    <select
      value={formData.businessType}
      onChange={(e) =>
        setFormData({
          ...formData,
          businessType: e.target.value,
        })
      }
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
</div>

        {/* Founded On */}
<div className="form-group">
  <label>
    Founded On <span className="required">*</span>
  </label>

  <div className="input-with-icon">
    <img src={CalendarIcon} alt="icon" />

    <input
      type="date"
      value={formData.foundedOn}
      onChange={(e) =>
        setFormData({
          ...formData,
          foundedOn: e.target.value,
        })
      }
    />
  </div>
</div>

        {/* City */}
<div className="form-group">
  <label>
    City <span className="required">*</span>
  </label>

  <div className="input-with-icon">
    <img src={CityIcon} alt="icon" />

    <input
      type="text"
      placeholder="Enter city name"
      value={formData.city}
      onChange={(e) =>
        setFormData({
          ...formData,
          city: e.target.value,
        })
      }
    />
  </div>
</div>

        {/* State */}
<div className="form-group">
  <label>
    State <span className="required">*</span>
  </label>

  <div className="input-with-icon">
    <img src={StateIcon} alt="icon" />

    <input
      type="text"
      placeholder="Enter state name"
      value={formData.state}
      onChange={(e) =>
        setFormData({
          ...formData,
          state: e.target.value,
        })
      }
    />
  </div>
</div>

        {/* Website */}
<div className="form-group">
  <label>
    Website <span className="required">*</span>
  </label>

  <div className="input-with-icon">
    <img src={WebsiteIcon} alt="icon" />

    <input
      type="url"
      placeholder="Enter official website URL"
      value={formData.website}
      onChange={(e) =>
        setFormData({
          ...formData,
          website: e.target.value,
        })
      }
    />
  </div>
</div>

        {/* Pincode */}
<div className="form-group">
  <label>
    Pincode <span className="required">*</span>
  </label>

  <div className="input-with-icon">
    <img src={PincodeIcon} alt="icon" />

    <input
      type="text"
      maxLength={6}
      placeholder="Enter pincode"
      value={formData.pincode}
onChange={(e) => {
  const value = e.target.value.replace(/\D/g, "");
  setFormData({
    ...formData,
    pincode: value,
  });
}}
    />
  </div>
</div>

        {/* Tredsure Score */}
<div className="form-group">
  <label>
    Tredsure Score <span className="required">*</span>
  </label>

  <div className="input-with-icon">
    <img src={ScoreIcon} alt="icon" />

    <input
      type="number"
      min="0"
      max="10"
      placeholder="Enter score (0-10)"
      value={formData.score}
onChange={(e) => {
  let value = e.target.value;
  if (value > 10) value = 10;
  if (value < 0) value = 0;

  setFormData({
    ...formData,
    score: value,
  });
}}
    />
  </div>
</div>

        {/* Address */}
<div className="form-group full">
  <label>
    Registered Business Address <span className="required">*</span>
  </label>

  <div className="input-with-icon textarea">.
    <img src={AddressIcon} alt="icon" className="input-icon"/>
    <textarea
      rows="2"
      placeholder="Enter your registered business address here"
      value={formData.address}
      onChange={(e) =>
        setFormData({
          ...formData,
          address: e.target.value,
        })
      }
    />
  </div>
</div>
      </div>
    </div>
  );
};

export default BusinessInformation;
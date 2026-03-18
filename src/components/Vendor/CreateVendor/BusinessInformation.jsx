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

const BusinessInformation = ({ formData, setFormData, errors, setErrors }) => {  // const [errors, setErrors] = useState({});
  const [openIndustry, setOpenIndustry] = useState(false);
const validateLogo = (file) => {
  if (!file) {
    setErrors((p) => ({
      ...p,
      businessLogo: "Logo is required"
    }));
    return;
  }

  const allowedTypes = ["image/png", "image/jpeg", "application/pdf"];

  if (!allowedTypes.includes(file.type)) {
    setErrors((p) => ({
      ...p,
      businessLogo: "Only JPG, PNG or PDF allowed"
    }));
    return;
  }

  if (file.size > 2 * 1024 * 1024) {
    setErrors((p) => ({
      ...p,
      businessLogo: "Max size 2MB"
    }));
    return;
  }

  // ✅ ADD THIS (very important)
  setErrors((p) => ({
    ...p,
    businessLogo: ""
  }));
};

  const validateName = (value) => {
    const regex = /^[a-zA-Z\s.&]+$/;
    setErrors((p) => ({
      ...p,
      businessName: regex.test(value) ? "" : "Only letters allowed",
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

  <label
    className={`upload-label ${errors.businessLogo  ? "input-error" : ""}`}
  >
    <img src={UploadIcon} alt="upload" />
    <span>Drop logo here</span>

    <input
      type="file"
      hidden
      onChange={(e) => {
        const file = e.target.files[0];
        setFormData({
          ...formData,
          businessLogo: file
        });
        validateLogo(file);
      }}
    />
  </label>

  {errors.businessLogo && (
    <small className="error">{errors.businessLogo}</small>
  )}
</div>

        {/* Business Name */}
        <div className="form-group">
          <label>
            Business Name <span className="required">*</span>
          </label>
<div className="input-with-icon">
  <img src={BusinessNameIcon} alt="icon" />
  <input
  className={errors.businessName ? "input-error" : ""}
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
{errors.businessName && (
  <small className="error">{errors.businessName}</small>
)}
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
       className={`select-box ${errors.industry ? "input-error" : ""}`}
        onClick={() => {
  setFormData({
    ...formData,
    industry: opt,
  });

  setErrors((prev) => ({
    ...prev,
    industry: ""
  }));

  setOpenIndustry(false);
}}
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
  {errors.industry && (
  <small className="error">{errors.industry}</small>
)}
</div>

        {/* Business Type */}
<div className="form-group">
  <label>
    Business Type <span className="required">*</span>
  </label>

  <div className="input-with-icon">
    <img src={BusinessTypeIcon} alt="icon" />

    <select
      className={errors.businessType ? "input-error" : ""}
      value={formData.businessType}
      onChange={(e) => {
  setFormData({
    ...formData,
    businessType: e.target.value,
  });

  setErrors((prev) => ({
    ...prev,
    businessType: ""
  }));
}}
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
  {errors.businessType && (
  <small className="error">{errors.businessType}</small>
)}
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
  className={errors.foundedOn ? "input-error" : ""}
  value={formData.foundedOn || ""}

  onChange={(e) => {
    setFormData({
      ...formData,
      foundedOn: e.target.value,
    });

    setErrors((prev) => ({
      ...prev,
      foundedOn: "",
    }));
  }}

  onBlur={(e) => {
    if (!e.target.value) {
      setErrors((prev) => ({
        ...prev,
        foundedOn: "This field is Required",
      }));
    }
  }}
/>
  </div>

  {errors.foundedOn && (
    <small className="error">{errors.foundedOn}</small>
  )}
</div>

        {/* City */}
<div className="form-group">
  <label>
    City <span className="required">*</span>
  </label>

  <div className="input-with-icon">
    <img src={CityIcon} alt="icon" />

   <input
  className={errors.city ? "input-error" : ""}
  type="text"
  placeholder="Enter city name"
  value={formData.city}
  onChange={(e) => {
    setFormData({
      ...formData,
      city: e.target.value,
    });

    setErrors((prev) => ({
      ...prev,
      city: "",
    }));
  }}
/>
  </div>{errors.city && <small className="error">{errors.city}</small>}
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
      value={formData.state || ""}
      className={errors.state ? "input-error" : ""}
      onChange={(e) => {
        setFormData({
          ...formData,
          state: e.target.value,
        });

        setErrors((prev) => ({
          ...prev,
          state: "",
        }));
      }}
    />
  </div>

  {errors.state && (
    <small className="error">{errors.state}</small>
  )}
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
      value={formData.website || ""}
      className={errors.website ? "input-error" : ""}
      onChange={(e) => {
        const value = e.target.value;

        setFormData({
          ...formData,
          website: value,
        });

        // ✅ simple URL validation (optional but recommended)
        const isValid =
          value === "" ||
          /^(https?:\/\/)?([\w.-]+)\.([a-z]{2,})(\/.*)?$/i.test(value);

        setErrors((prev) => ({
          ...prev,
          website: isValid ? "" : "Enter valid website URL",
        }));
      }}
    />
  </div>

  {errors.website && (
    <small className="error">{errors.website}</small>
  )}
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
      value={formData.pincode || ""}
      className={errors.pincode ? "input-error" : ""}
      onChange={(e) => {
        const value = e.target.value.replace(/\D/g, ""); // only numbers

        setFormData({
          ...formData,
          pincode: value,
        });

        // ✅ validation
        if (value.length < 6) {
          setErrors((prev) => ({
            ...prev,
            pincode: "Enter valid 6 digit pincode",
          }));
        } else {
          setErrors((prev) => ({
            ...prev,
            pincode: "",
          }));
        }
      }}
    />
  </div>

  {errors.pincode && (
    <small className="error">{errors.pincode}</small>
  )}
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
value={formData.score ?? ""}
  className={errors.score ? "input-error" : ""}

  onChange={(e) => {
    const value = e.target.value;

    if (value === "") {
      setFormData({ ...formData, score: "" });
      setErrors((prev) => ({
        ...prev,
        score: "This field is Required",
      }));
      return;
    }

    const num = Number(value);

    if (num < 0 || num > 10) {
      setErrors((prev) => ({
        ...prev,
        score: "Score must be between 0 and 10",
      }));
    } else {
      setErrors((prev) => ({
        ...prev,
        score: "",
      }));
    }

    setFormData({
      ...formData,
      score: num,
    });
  }}

onBlur={(e) => {
  const value = e.target.value;

  if (value === "") {
    setErrors((prev) => ({
      ...prev,
      score: "This field is Required",
    }));
  }
}}
/>
  </div>

  {errors.score && (
    <small className="error">{errors.score}</small>
  )}
</div>

        {/* Address */}
<div className="form-group full">
  <label>
    Registered Business Address <span className="required">*</span>
  </label>

  <div className="input-with-icon textarea">
    <img src={AddressIcon} alt="icon" className="input-icon"/>
    <textarea
    className={errors.address ? "input-error" : ""}
      rows="2"
      placeholder="Enter your registered business address here"
      value={formData.address}
      onChange={(e) => {
  setFormData({
    ...formData,
    address: e.target.value,
  });

  setErrors((prev) => ({
    ...prev,
    address: "",
  }));
}}
    />
  </div>
  {errors.address && (
  <small className="error">{errors.address}</small>
)}
</div>
      </div>
    </div>
  );
};

export default BusinessInformation;
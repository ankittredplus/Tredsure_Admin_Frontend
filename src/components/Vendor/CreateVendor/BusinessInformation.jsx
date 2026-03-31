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
import ReusableDropdown from "../../../components/common/ReusableDropdown/ReusableDropdown";
import ProductIcon from "../../../assets/images/product.png";
import BusinessOverviewIcon from "../../../assets/images/businessoverview.png";

const industryOptions = [
  { label: "Information Technology (IT)", value: "Information Technology (IT)" },
  { label: "FinTech", value: "FinTech" },
  { label: "Logistics & Transportation", value: "Logistics & Transportation" },
  { label: "Healthcare & Pharmaceuticals", value: "Healthcare & Pharmaceuticals" },
];
const businessTypeOptions = [
  { label: "Sole Proprietorship", value: "Sole Proprietorship" },
  { label: "Partnership Firm", value: "Partnership Firm" },
  { label: "Public Limited Company", value: "Public Limited Company" },
  { label: "Limited Liability Partnership (LLP)", value: "Limited Liability Partnership (LLP)" },
  { label: "One Person Company (OPC)", value: "One Person Company (OPC)" },
];

const BusinessInformation = ({ formData, setFormData, errors, setErrors }) => {  // const [errors, setErrors] = useState({});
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

const [cityOptions, setCityOptions] = useState([
  { label: "Surat", value: "Surat" },
  { label: "Mumbai", value: "Mumbai" },
  { label: "Delhi", value: "Delhi" },
  { label: "Bangalore", value: "Bangalore" },
  { label: "Ahmedabad", value: "Ahmedabad" },
]);

const [industryOptionsState, setIndustryOptionsState] = useState(industryOptions);
const [businessTypeOptionsState, setBusinessTypeOptionsState] = useState(businessTypeOptions);
const [stateOptions, setStateOptions] = useState([
  { label: "Gujarat", value: "Gujarat" },
  { label: "Maharashtra", value: "Maharashtra" },
  { label: "Delhi", value: "Delhi" },
  { label: "Karnataka", value: "Karnataka" },
  { label: "Tamil Nadu", value: "Tamil Nadu" },
]);
const [showPopup, setShowPopup] = useState(false);
const [tempValue, setTempValue] = useState("");
  return (
    <div className="vendor-form-card">
      <h3 className="vendor-form-title">Business Information</h3>

      <div className="vendor-form-grid">
        {/* Business Logo */}
<div className="form-group">
  <span className="field-label">
    Business Logo <span className="required">*</span>
  </span>

  <label className={`upload-label 
  ${errors.businessLogo ? "input-error" : ""} 
  ${!formData.businessLogo ? "placeholder" : ""}
`}>
    <img src={UploadIcon} alt="upload" />
    <span className="upload-text" >Drop logo here</span>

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

<div className="input-with-icon">
  <img src={IndustryTypeIcon} alt="icon" />

  <ReusableDropdown
    value={formData.industry}
    options={industryOptionsState}
    placeholder="Select industry type"
    onChange={(val) => {
      setFormData({
        ...formData,
        industry: val,
      });

      setErrors((prev) => ({
        ...prev,
        industry: "",
      }));
    }}
    className={errors.industry ? "rd-error" : ""}
    addOptionLabel="Add Industry"
    onAddOptionClick={(newVal) => {
    const newOption = { label: newVal, value: newVal };

setIndustryOptionsState((prev) => [...prev, newOption]);
    setFormData({
      ...formData,
      industry: newVal,
    });
  }}
  />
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
<ReusableDropdown
  value={formData.businessType}
  options={businessTypeOptionsState}
  placeholder="Select business type"
  onChange={(val) => {
    setFormData({
      ...formData,
      businessType: val,
    });

    setErrors((prev) => ({
      ...prev,
      businessType: "",
    }));
  }}
  className={errors.businessType ? "rd-error" : ""}
  addOptionLabel="Add Business"
  onAddOptionClick={(newVal) => {
    const newOption = { label: newVal, value: newVal };

    setBusinessTypeOptionsState((prev) => [...prev, newOption]);

    setFormData({
      ...formData,
      businessType: newVal,
    });
  }}
/>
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
<ReusableDropdown
  value={formData.city}
  options={cityOptions}
  placeholder="Select or Add city"
  onChange={(val) => {
    setFormData({
      ...formData,
      city: val,
    });

    setErrors((prev) => ({
      ...prev,
      city: "",
    }));
  }}
  className={errors.city ? "rd-error" : ""}
  addOptionLabel="Add City"
  onAddOptionClick={(newVal) => {
  const exists = cityOptions.some(
    (opt) => opt.value.toLowerCase() === newVal.toLowerCase()
  );

  if (exists) return;

  const newOption = { label: newVal, value: newVal };

  setCityOptions((prev) => [...prev, newOption]);

  setFormData({
    ...formData,
    city: newVal,
  });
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

<ReusableDropdown
  value={formData.state}
  options={stateOptions}
  placeholder="Select or Add state"
  onChange={(val) => {
    setFormData({
      ...formData,
      state: val,
    });

    setErrors((prev) => ({
      ...prev,
      state: "",
    }));
  }}
  className={errors.state ? "rd-error" : ""}
  addOptionLabel="Add State"
  onAddOptionClick={(newVal) => {
    const exists = stateOptions.some(
      (opt) => opt.value.toLowerCase() === newVal.toLowerCase()
    );

    if (exists) return;

    const newOption = { label: newVal, value: newVal };

    setStateOptions((prev) => [...prev, newOption]);

    setFormData({
      ...formData,
      state: newVal,
    });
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

        {/* Product & Services */}
<div className="form-group full">
  <label>
    Product and Services <span className="required">*</span>
  </label>

  <div className="input-with-icon textarea plus-wrapper">
    <img src={ProductIcon} alt="icon" className="input-icon" />

    {/* TEXTAREA */}
    <textarea
      className={errors.product ? "input-error" : ""}
      rows="2"
      placeholder="Enter your Product and Services here"
      value={formData.product}
      readOnly
    />

    {/* ➕ BUTTON */}
    <button
      type="button"
      className="plus-btn"
      onClick={() => setShowPopup(true)}
    >
      +
    </button>

    {/* POPUP */}
    {showPopup && (
      <div className="popup">
        <input
          autoFocus
          type="text"
          placeholder="Add item and press Enter"
          value={tempValue}
          onChange={(e) => setTempValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && tempValue.trim()) {
              const newValue = formData.product
                ? formData.product + ", " + tempValue
                : tempValue;

              setFormData({
                ...formData,
                product: newValue,
              });

              setTempValue("");
              setShowPopup(false);
            }
          }}
        />
      </div>
    )}
  </div>

  {/* ERROR */}
  {errors.product && (
    <small className="error">{errors.product}</small>
  )}
</div>

        {/* Business Overview */}
        <div className="form-group full">
  <label>
     Business Overview <span className="required">*</span>
  </label>

  <div className="input-with-icon textarea">
    <img src={BusinessOverviewIcon} alt="icon" className="input-icon"/>
    <textarea
    className={errors.business ? "input-error" : ""}
      rows="2"
      placeholder="Enter your Business Overview here"
      value={formData.business}
      onChange={(e) => {
  setFormData({
    ...formData,
    business: e.target.value,
  });

  setErrors((prev) => ({
    ...prev,
    business: "",
  }));
}}
    />
  </div>
  {errors.business && (
  <small className="error">{errors.business}</small>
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
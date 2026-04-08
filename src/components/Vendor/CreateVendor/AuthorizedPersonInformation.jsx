import React, { useState} from "react";
import "./AuthorizedPersonInformation.css";
import PersonIcon from "../../../assets/images/person.png";
import DesignationIcon from "../../../assets/images/designation.png";
import PhoneIcon from "../../../assets/images/phone.png";
import AlternatePhoneIcon from "../../../assets/images/phone.png";
import IdCardIcon from "../../../assets/images/residential.png";
import UploadIcon from "../../../assets/images/upload.png";
import EmailIcon from "../../../assets/images/email.png";
import AddressIcon from "../../../assets/images/address.png";
import AuthorizedPhotoIcon from "../../../assets/images/upload.png";
import ReusableDropdown from "../../../components/common/ReusableDropdown/ReusableDropdown";

const AuthorizedPersonInformation = ({ formData, setFormData, errors, setErrors }) => {
  const [authorizedresidentialProofOptions, setauthorizedresidentialProofOptions] = useState([
  { label: "Voter Id Card", value: "Voter Id Card" },
  { label: "Aadhar Card", value: "Aadhar Card" },
  { label: "Pan Card", value: "Pan Card" },
  { label: "Passport", value: "Passport" },
]);
  return (
    <div className="vendor-form-card">
      <h3 className="vendor-form-title">Authorized Person’s Information</h3>

      <div className="vendor-form-grid">

{/* Authorized Person Photo */}
<div className="form-group">
  <span className="field-label">
    Authorized Person Photo <span className="required">*</span>
  </span>

<label className={`upload-label ${errors.authorizedPersonPhoto ? "input-error" : ""}`}> 
  
    <img src={AuthorizedPhotoIcon} alt="icon" />
    <span style={{ color: "rgba(255, 255, 255, 0.6)", fontSize: "16px"}}>Drop photo here</span>
    <input
      type="file"
      hidden
      onChange={(e) =>
        setFormData({
          ...formData,
          authorizedPersonPhoto: e.target.files[0]
        })
      }
    />
  </label>
  {errors.authorizedPersonPhoto && (
  <small className="error">{errors.authorizedPersonPhoto}</small>
)}
</div>

{/* Authorized Person Name */}
<div className="form-group">
  <label>Authorized Person Name <span className="required">*</span></label>

  <div className="input-with-icon">
    <img src={PersonIcon} alt="icon" />

    <input
      type="text"
        className={errors.authorizedPersonName ? "input-error" : ""}
      placeholder="Enter Authorized Person Name Here"
      value={formData.authorizedPersonName || ""}
      onChange={(e) => {
  setFormData({
    ...formData,
    authorizedPersonName: e.target.value
  });

  setErrors((prev) => ({
    ...prev,
    authorizedPersonName: ""
  }));
}}
    />
    
  </div>
  {errors.authorizedPersonName && (
  <small className="error">{errors.authorizedPersonName}</small>
)}
</div>

{/* Designation */}
<div className="form-group">
  <label>Designation <span className="required">*</span></label>

  <div className="input-with-icon">
    <img src={DesignationIcon} alt="icon" />

    <input
      type="text"
      className={errors.authorizedDesignation ? "input-error" : ""}
      placeholder="Enter Designation Here"
      value={formData.authorizedDesignation || ""}
      onChange={(e) => {
  setFormData({
    ...formData,
    authorizedDesignation: e.target.value
  });

  setErrors((prev) => ({
    ...prev,
    authorizedDesignation: ""
  }));
}}
    />
   
  </div> {errors.authorizedDesignation && (
  <small className="error">{errors.authorizedDesignation}</small>
)}
</div>

{/* Contact Number */}
<div className="form-group">
  <label>Contact No. <span className="required">*</span></label>

  <div className="input-with-icon">
    <img src={PhoneIcon} alt="icon" />

    <input
    className={errors.authorizedContact ? "input-error" : ""}
      type="text"
      placeholder="Enter Contact No. Here"
      value={formData.authorizedContact || ""}
      onChange={(e) => {
  setFormData({
    ...formData,
    authorizedContact: e.target.value
  });

  setErrors((prev) => ({
    ...prev,
    authorizedContact: ""
  }));
}}
    />
    
  </div>{errors.authorizedContact && (
  <small className="error">{errors.authorizedContact}</small>
)}
</div>

{/* Alternate Number */}
<div className="form-group">
  <label>Alternate No.</label>

  <div className="input-with-icon">
    <img src={AlternatePhoneIcon} alt="icon" />

    <input
      type="text"
      placeholder="Enter Alternate No. Here"
      value={formData.authorizedAlternateContact || ""}
      className={errors.authorizedAlternateContact ? "input-error" : ""}
      onChange={(e) => {
        const value = e.target.value.replace(/\D/g, ""); // only numbers

        setFormData({
          ...formData,
          authorizedAlternateContact: value
        });

        // ✅ validation
        if (value && value.length < 10) {
          setErrors((prev) => ({
            ...prev,
            authorizedAlternateContact: "Enter valid 10 digit number"
          }));
        } else {
          setErrors((prev) => ({
            ...prev,
            authorizedAlternateContact: ""
          }));
        }
      }}
    />
  </div>

  {errors.authorizedAlternateContact && (
    <small className="error">{errors.authorizedAlternateContact}</small>
  )}
</div>

{/* Residential Proof */}
<div className="form-group">
  <label>
    Residential Proof <span className="required">*</span>
  </label>

  <div className="input-with-icon">
    <img src={IdCardIcon} alt="icon" />

    <ReusableDropdown
      value={formData.authorizedresidentialProof}
      options={authorizedresidentialProofOptions}
      placeholder="Select proof"
      onChange={(val) => {
        setFormData({
          ...formData,
          authorizedresidentialProof: val,
        });

        setErrors((prev) => ({
          ...prev,
          authorizedresidentialProof: "",
        }));
      }}
      className={errors.authorizedresidentialProof ? "rd-error" : ""}
      addOptionLabel="Add Proof"
      onAddOptionClick={(newVal) => {
        const exists = authorizedresidentialProofOptions.some(
          (opt) => opt.value.toLowerCase() === newVal.toLowerCase()
        );

        if (exists) return;

        const newOption = { label: newVal, value: newVal };

        setauthorizedresidentialProofOptions((prev) => [...prev, newOption]);

        setFormData({
          ...formData,
          authorizedresidentialProof: newVal,
        });
      }}
    />
  </div>

  {errors.residentialProof && (
    <small className="error">{errors.residentialProof}</small>
  )}
</div>

{/* Upload ID Proof */}
<div className="form-group">
  <span className="field-label">
    Upload Id Proof <span className="required">*</span>
  </span>

  <label className={`upload-label ${errors.authorizedIdProof ? "input-error" : ""}`}>
    <img src={UploadIcon} alt="icon" />
    <span style={{ color: "rgba(255, 255, 255, 0.6)", fontSize: "16px"}}>Drop document here</span>
    <input
      type="file"
      hidden
      onChange={(e) =>
        setFormData({
          ...formData,
          authorizedIdProof: e.target.files[0]
        })
      }
    />
  </label>
  {errors.authorizedIdProof && (
  <small className="error">{errors.authorizedIdProof}</small>
)}
</div>

{/* Email */}
<div className="form-group">
  <label>Email Address <span className="required">*</span></label>

  <div className="input-with-icon">
    <img src={EmailIcon} alt="icon" />

    <input
    className={errors.authorizedEmail ? "input-error" : ""}
      type="email"
      placeholder="Enter Email Address Here"
      value={formData.authorizedEmail || ""}
      onChange={(e) => {
  setFormData({
    ...formData,
    authorizedEmail: e.target.value
  });

  setErrors((prev) => ({
    ...prev,
    authorizedEmail: ""
  }));
}}
    />
    
  </div>{errors.authorizedEmail && (
  <small className="error">{errors.authorizedEmail}</small>
)}
</div>

{/* Residential Address */}
<div className="form-group full">
  <label>Residential Address <span className="required">*</span></label>

  <div className="input-with-icon textarea">
    <img src={AddressIcon} alt="icon" />

    <textarea
    className={errors.authorizedAddress ? "input-error" : ""}
      rows="3"
      placeholder="Enter Residential Address Here"
      value={formData.authorizedAddress || ""}
      onChange={(e) => {
  setFormData({
    ...formData,
    authorizedAddress: e.target.value
  });

  setErrors((prev) => ({
    ...prev,
    authorizedAddress: ""
  }));
}}
    />
    
  </div>{errors.authorizedAddress && (
  <small className="error">{errors.authorizedAddress}</small>
)}
</div>

      </div>
    </div>
  );
};

export default AuthorizedPersonInformation;
import React, { useState } from "react";
import "./OwnershipDetails.css";
import OwnershipPhotoIcon from "../../../assets/images/upload.png";
import PersonIcon from "../../../assets/images/person.png";
import DesignationIcon from "../../../assets/images/designation.png";
import PhoneIcon from "../../../assets/images/phone.png";
import AlternatePhoneIcon from "../../../assets/images/phone.png";
import ResidentialIcon from "../../../assets/images/residential.png"; 
import EmailIcon from "../../../assets/images/email.png";
import AddressIcon from "../../../assets/images/address.png";
import UploadIcon from "../../../assets/images/upload.png";
import ReusableDropdown from "../../../components/common/ReusableDropdown/ReusableDropdown";

const OwnershipDetails = ({ formData, setFormData, errors, setErrors }) => {
const [residentialProofOptions, setResidentialProofOptions] = useState([
  { label: "Voter Id Card", value: "Voter Id Card" },
  { label: "Aadhar Card", value: "Aadhar Card" },
  { label: "Pan Card", value: "Pan Card" },
  { label: "Passport", value: "Passport" },
]);
  return (
    <div className="vendor-form-card ownership-card">
      <h3 className="vendor-form-title">Ownership Details</h3>

      <div className="vendor-form-grid ownership-grid">

{/* Ownership Photo */}
<div className="form-group">
  <span className="field-label">
    Ownership Photo <span className="required">*</span>
  </span>

  <label className={`upload-label ${errors.ownershipPhoto ? "input-error" : ""}`}>
    <img src={OwnershipPhotoIcon} alt="icon" />
    <span style = {{color: "rgba(255, 255, 255, 0.6)",  fontSize: "13px"}} >Drop photo here</span>
    <input
      type="file"
      hidden
      onChange={(e) => {
        const file = e.target.files[0];

        setFormData({
          ...formData,
          ownershipPhoto: file
        });

        setErrors((prev) => ({
          ...prev,
          ownershipPhoto: ""
        }));
      }}
    />
  </label>
  {errors.ownershipPhoto && (
    <small className="error">{errors.ownershipPhoto}</small>
  )}
</div>

{/* Owner Name */}
<div className="form-group">
  <label>
    Authorized Person Name <span className="required">*</span>
  </label>

  <div className="input-with-icon">
    <img src={PersonIcon} alt="icon" />

    <input
      type="text"
      placeholder="Enter authorized person name here"
      value={formData.ownerName || ""}
      className={errors.ownerName ? "input-error" : ""}
      onChange={(e) => {
        setFormData({
          ...formData,
          ownerName: e.target.value
        });

        setErrors((prev) => ({
          ...prev,
          ownerName: ""
        }));
      }}
    />
  </div>

  {errors.ownerName && <small className="error">{errors.ownerName}</small>}
</div>

{/* Designation */}
<div className="form-group">
  <label>
    Designation <span className="required">*</span>
  </label>

  <div className="input-with-icon">
    <img src={DesignationIcon} alt="icon" />

    <input
      type="text"
      placeholder="Enter designation here"
      value={formData.ownerDesignation || ""}
      className={errors.ownerDesignation ? "input-error" : ""}
      onChange={(e) => {
        setFormData({
          ...formData,
          ownerDesignation: e.target.value
        });

        setErrors((prev) => ({
          ...prev,
          ownerDesignation: ""
        }));
      }}
    />
  </div>

  {errors.ownerDesignation && (
    <small className="error">{errors.ownerDesignation}</small>
  )}
</div>

{/* Contact */}
<div className="form-group">
  <label>
    Contact No. <span className="required">*</span>
  </label>

  <div className="input-with-icon">
    <img src={PhoneIcon} alt="icon" />

    <input
      type="text"
      placeholder="Enter contact number here"
      value={formData.ownerContact || ""}
      className={errors.ownerContact ? "input-error" : ""}
      onChange={(e) => {
        const value = e.target.value.replace(/\D/g, "");

        setFormData({
          ...formData,
          ownerContact: value
        });

        if (value.length < 10) {
          setErrors((prev) => ({
            ...prev,
            ownerContact: "Enter valid 10 digit number"
          }));
        } else {
          setErrors((prev) => ({
            ...prev,
            ownerContact: ""
          }));
        }
      }}
    />
  </div>

  {errors.ownerContact && (
    <small className="error">{errors.ownerContact}</small>
  )}
</div>

{/* Alternate */}
<div className="form-group">
  <label>Alternate No.</label>

  <div className="input-with-icon">
    <img src={AlternatePhoneIcon} alt="icon" />

    <input
      type="text"
      placeholder="Enter alternate number here"
      value={formData.ownerAlternateContact || ""}
      className={errors.ownerAlternateContact ? "input-error" : ""}
      onChange={(e) => {
        const value = e.target.value.replace(/\D/g, "");

        setFormData({
          ...formData,
          ownerAlternateContact: value
        });

        if (value && value.length < 10) {
          setErrors((prev) => ({
            ...prev,
            ownerAlternateContact: "Enter valid number"
          }));
        } else {
          setErrors((prev) => ({
            ...prev,
            ownerAlternateContact: ""
          }));
        }
      }}
    />
  </div>

  {errors.ownerAlternateContact && (
    <small className="error">{errors.ownerAlternateContact}</small>
  )}
</div>

{/* Residential Proof */}
<div className="form-group">
  <label>
    Residential Proof <span className="required">*</span>
  </label>

  <div className="input-with-icon">
    <img src={ResidentialIcon} alt="icon" />

    <ReusableDropdown
      value={formData.ownerResidentialProof}
      options={residentialProofOptions}
      placeholder="Select residential proof"
      onChange={(val) => {
        setFormData({
          ...formData,
          ownerResidentialProof: val,
        });

        setErrors((prev) => ({
          ...prev,
          ownerResidentialProof: "",
        }));
      }}
      className={errors.ownerResidentialProof ? "rd-error" : ""}
      addOptionLabel="Add Proof"
      onAddOptionClick={(newVal) => {
        const exists = residentialProofOptions.some(
          (opt) => opt.value.toLowerCase() === newVal.toLowerCase()
        );

        if (exists) return;

        const newOption = { label: newVal, value: newVal };

        setResidentialProofOptions((prev) => [...prev, newOption]);

        setFormData({
          ...formData,
          ownerResidentialProof: newVal,
        });
      }}
    />
  </div>

  {errors.ownerResidentialProof && (
    <small className="error">{errors.ownerResidentialProof}</small>
  )}
</div>

{/* Upload ID Proof */}
<div className="form-group">
  <span className="field-label">
    Upload ID Proof <span className="required">*</span>
  </span>

  <label className={`upload-label ${errors.ownerIdProof ? "input-error" : ""}`}>
    <img src={UploadIcon} alt="icon" />
    <span style={{ color: "rgba(255, 255, 255, 0.6)", fontSize: "16px"}}>Drop document here</span>

    <input
      type="file"
      hidden
      onChange={(e) => {
        const file = e.target.files[0];

        setFormData({
          ...formData,
          ownerIdProof: file
        });

        setErrors((prev) => ({
          ...prev,
          ownerIdProof: ""
        }));
      }}
    />
  </label>

  {errors.ownerIdProof && (
    <small className="error">{errors.ownerIdProof}</small>
  )}
</div>

{/* Email */}
<div className="form-group">
  <label>
    Email Address <span className="required">*</span>
  </label>

  <div className="input-with-icon">
    <img src={EmailIcon} alt="icon" />

    <input
      type="email"
      placeholder="Enter email address here"
      value={formData.ownerEmail || ""}
      className={errors.ownerEmail ? "input-error" : ""}
      onChange={(e) => {
        setFormData({
          ...formData,
          ownerEmail: e.target.value
        });

        setErrors((prev) => ({
          ...prev,
          ownerEmail: ""
        }));
      }}
    />
  </div>

  {errors.ownerEmail && (
    <small className="error">{errors.ownerEmail}</small>
  )}
</div>

{/* Address */}
<div className="form-group full">
  <label>
    Residential Address <span className="required">*</span>
  </label>

  <div className="input-with-icon textarea">
    <img src={AddressIcon} alt="icon" />

    <textarea
      rows="3"
      placeholder="Enter residential address here"
      value={formData.ownerAddress || ""}
      className={errors.ownerAddress ? "input-error" : ""}
      onChange={(e) => {
        setFormData({
          ...formData,
          ownerAddress: e.target.value
        });

        setErrors((prev) => ({
          ...prev,
          ownerAddress: ""
        }));
      }}
    />
  </div>

  {errors.ownerAddress && (
    <small className="error">{errors.ownerAddress}</small>
  )}
</div>

      </div>
    </div>
  );
};

export default OwnershipDetails;
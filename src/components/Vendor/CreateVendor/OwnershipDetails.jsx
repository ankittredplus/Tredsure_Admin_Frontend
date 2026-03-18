import React, { useState, useRef } from "react";
import "./OwnershipDetails.css";
import OwnershipPhotoIcon from "../../../assets/images/upload.png";
import PersonIcon from "../../../assets/images/person.png";
import DesignationIcon from "../../../assets/images/designation.png";
import PhoneIcon from "../../../assets/images/phone.png";
import AlternatePhoneIcon from "../../../assets/images/phone.png";
import ResidentialIcon from "../../../assets/images/residential.png"; 
import UploadIcon from "../../../assets/images/upload.png";
import EmailIcon from "../../../assets/images/email.png";
import AddressIcon from "../../../assets/images/address.png";
const RESIDENTIAL_PROOFS = [
  "Voter Id card",
  "Aadhaar Card",
  "Pan Card",
  "Passport",
];

const OwnershipDetails = ({ formData, setFormData }) => {

  const [proofOpen, setProofOpen] = useState(false);
  const dropdownRef = useRef(null);

  return (
    <div className="vendor-form-card ownership-card">
      <h3 className="vendor-form-title">Ownership Details</h3>

      <div className="vendor-form-grid ownership-grid">

{/* Ownership Photo */}
<div className="form-group">
  <span className="field-label">
    Ownership Photo <span className="required">*</span>
  </span>

  <label className="upload-label">
    <img src={OwnershipPhotoIcon} alt="icon" />
    <span>Drop photo here</span>

    <input
      type="file"
      hidden
      onChange={(e) =>
        setFormData({
          ...formData,
          ownershipPhoto: e.target.files[0]
        })
      }
    />
  </label>
</div>

{/* Authorized Person Name */}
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
      onChange={(e) =>
        setFormData({
          ...formData,
          ownerName: e.target.value
        })
      }
    />
  </div>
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
      onChange={(e) =>
        setFormData({
          ...formData,
          ownerDesignation: e.target.value
        })
      }
    />
  </div>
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
      onChange={(e) =>
        setFormData({
          ...formData,
          ownerContact: e.target.value
        })
      }
    />
  </div>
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
      onChange={(e) =>
        setFormData({
          ...formData,
          ownerAlternateContact: e.target.value
        })
      }
    />
  </div>
</div>

{/* Residential Proof */}
<div className="form-group" ref={dropdownRef}>
  <label>
    Residential Proof <span className="required">*</span>
  </label>

  <div className="input-with-icon">
    <img src={ResidentialIcon} alt="icon" />

    <div
      className="custom-select"
      onClick={() => setProofOpen(!proofOpen)}
    >
      <span className={formData.ownerResidentialProof ? "selected" : "placeholder"}>
        {formData.ownerResidentialProof || "Select residential proof"}
      </span>

      <i className={`chevron ${proofOpen ? "open" : ""}`} />
    </div>
  </div>

  {proofOpen && (
    <div className="custom-select-menu">
      {RESIDENTIAL_PROOFS.map((item) => (
        <div
          key={item}
          className="custom-option"
          onClick={() => {
            setFormData({
              ...formData,
              ownerResidentialProof: item
            });
            setProofOpen(false);
          }}
        >
          {item}
        </div>
      ))}
    </div>
  )}
</div>

{/* Upload ID Proof */}
<div className="form-group">
  <span className="field-label">
    Upload ID Proof <span className="required">*</span>
  </span>

  <label className="upload-label">
    <img src={UploadIcon} alt="icon" />
    <span>Drop document here</span>

    <input
      type="file"
      hidden
      onChange={(e) =>
        setFormData({
          ...formData,
          ownerIdProof: e.target.files[0]
        })
      }
    />
  </label>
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
      onChange={(e) =>
        setFormData({
          ...formData,
          ownerEmail: e.target.value
        })
      }
    />
  </div>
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
      onChange={(e) =>
        setFormData({
          ...formData,
          ownerAddress: e.target.value
        })
      }
    />
  </div>
</div>

      </div>
    </div>
  );
};

export default OwnershipDetails;
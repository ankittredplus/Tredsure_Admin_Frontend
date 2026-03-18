import React from "react";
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
const AuthorizedPersonInformation = ({ formData, setFormData }) => {

  return (
    <div className="vendor-form-card">
      <h3 className="vendor-form-title">Authorized Person’s Information</h3>

      <div className="vendor-form-grid">

{/* Authorized Person Photo */}
<div className="form-group">
  <span className="field-label">
    Authorized Person Photo <span className="required">*</span>
  </span>

  <label className="upload-label">
    <img src={AuthorizedPhotoIcon} alt="icon" />
    <span>Drop photo here</span>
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
</div>

{/* Authorized Person Name */}
<div className="form-group">
  <label>Authorized Person Name <span className="required">*</span></label>

  <div className="input-with-icon">
    <img src={PersonIcon} alt="icon" />

    <input
      type="text"
      placeholder="Enter Authorized Person Name Here"
      value={formData.authorizedPersonName || ""}
      onChange={(e) =>
        setFormData({
          ...formData,
          authorizedPersonName: e.target.value
        })
      }
    />
  </div>
</div>

{/* Designation */}
<div className="form-group">
  <label>Designation <span className="required">*</span></label>

  <div className="input-with-icon">
    <img src={DesignationIcon} alt="icon" />

    <input
      type="text"
      placeholder="Enter Designation Here"
      value={formData.authorizedDesignation || ""}
      onChange={(e) =>
        setFormData({
          ...formData,
          authorizedDesignation: e.target.value
        })
      }
    />
  </div>
</div>

{/* Contact Number */}
<div className="form-group">
  <label>Contact No. <span className="required">*</span></label>

  <div className="input-with-icon">
    <img src={PhoneIcon} alt="icon" />

    <input
      type="text"
      placeholder="Enter Contact No. Here"
      value={formData.authorizedContact || ""}
      onChange={(e) =>
        setFormData({
          ...formData,
          authorizedContact: e.target.value
        })
      }
    />
  </div>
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
      onChange={(e) =>
        setFormData({
          ...formData,
          authorizedAlternateContact: e.target.value
        })
      }
    />
  </div>
</div>

{/* Residential Proof */}
<div className="form-group">
  <label>Residential Proof <span className="required">*</span></label>

  <div className="input-with-icon">
    <img src={IdCardIcon} alt="icon" />

    <select
      value={formData.residentialProof || ""}
      onChange={(e) =>
        setFormData({
          ...formData,
          residentialProof: e.target.value
        })
      }
    >
      <option value="">Select proof</option>
      <option value="Voter Id card">Voter Id card</option>
      <option value="Aadhaar Card">Aadhaar Card</option>
      <option value="Passport">Passport</option>
    </select>
  </div>
</div>

{/* Upload ID Proof */}
<div className="form-group">
  <span className="field-label">
    Upload Id Proof <span className="required">*</span>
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
          authorizedIdProof: e.target.files[0]
        })
      }
    />
  </label>
</div>

{/* Email */}
<div className="form-group">
  <label>Email Address <span className="required">*</span></label>

  <div className="input-with-icon">
    <img src={EmailIcon} alt="icon" />

    <input
      type="email"
      placeholder="Enter Email Address Here"
      value={formData.authorizedEmail || ""}
      onChange={(e) =>
        setFormData({
          ...formData,
          authorizedEmail: e.target.value
        })
      }
    />
  </div>
</div>

{/* Residential Address */}
<div className="form-group full">
  <label>Residential Address <span className="required">*</span></label>

  <div className="input-with-icon textarea">
    <img src={AddressIcon} alt="icon" />

    <textarea
      rows="3"
      placeholder="Enter Residential Address Here"
      value={formData.authorizedAddress || ""}
      onChange={(e) =>
        setFormData({
          ...formData,
          authorizedAddress: e.target.value
        })
      }
    />
  </div>
</div>

      </div>
    </div>
  );
};

export default AuthorizedPersonInformation;
import React from "react";
import "./AuthorizedPersonInformation.css";

const AuthorizedPersonInformation = () => {
  return (
    <div className="vendor-form-card">
      <h3 className="vendor-form-title">Authorized Person’s Information</h3>

      <div className="vendor-form-grid">
        {/* Authorized Person Photo */}
        <div className="form-group">
          <label>Authorized Person Photo *</label>
          <div className="upload-box">
            Drop Photo Here (JPG, PNG, PDF)
          </div>
        </div>

        <div className="form-group">
          <label>Authorized Person Name *</label>
          <input type="text" placeholder="William John Sharp" />
        </div>

        <div className="form-group">
          <label>Designation *</label>
          <input type="text" placeholder="ReactJS" />
        </div>

        <div className="form-group">
          <label>Contact No. *</label>
          <input type="text" placeholder="+91 0123456789" />
        </div>

        <div className="form-group">
          <label>Alternate No.</label>
          <input type="text" placeholder="+91 0123456789" />
        </div>

        <div className="form-group">
          <label>Residential Proof *</label>
          <select>
            <option>Voter Id card</option>
            <option>Aadhaar Card</option>
            <option>Passport</option>
          </select>
        </div>

        <div className="form-group">
          <label>Upload Id Proof *</label>
          <div className="upload-box">Drop Your Document</div>
        </div>

        <div className="form-group">
          <label>Email Address *</label>
          <input type="email" placeholder="williamsharp4157@gmail.com" />
        </div>

        <div className="form-group full">
          <label>Residential Address *</label>
          <textarea
            rows="3"
            placeholder="914, 9th Floor, Maple Trade Center, Ahmedabad, Gujarat"
          />
        </div>
      </div>
    </div>
  );
};

export default AuthorizedPersonInformation;

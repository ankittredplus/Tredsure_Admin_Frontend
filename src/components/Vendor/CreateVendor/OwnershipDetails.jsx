import React, { useState, useRef } from "react";
import "./OwnershipDetails.css";

const RESIDENTIAL_PROOFS = [
  "Voter Id card",
  "Aadhaar Card",
  "Pan Card",
  "Passport",
];

const OwnershipDetails = () => {
  const [proofOpen, setProofOpen] = useState(false);
  const [selectedProof, setSelectedProof] = useState("");
  const dropdownRef = useRef(null);

  return (
    <div className="vendor-form-card ownership-card">
      <h3 className="vendor-form-title">Ownership Details</h3>

      <div className="vendor-form-grid ownership-grid">

        {/* Ownership Photo */}
        <div className="form-group">
          <label>
            Ownership Photo <span className="required">*</span>
          </label>
          <div className="upload-box">
            Drop photo here (JPG, PNG, PDF)
          </div>
        </div>

        {/* Authorized Person Name */}
        <div className="form-group">
          <label>
            Authorized Person Name <span className="required">*</span>
          </label>
          <input
            type="text"
            placeholder="Enter authorized person name here"
          />
        </div>

        {/* Designation */}
        <div className="form-group">
          <label>
            Designation <span className="required">*</span>
          </label>
          <input
            type="text"
            placeholder="Enter designation here"
          />
        </div>

        {/* Contact */}
        <div className="form-group">
          <label>
            Contact No. <span className="required">*</span>
          </label>
          <input
            type="text"
            placeholder="Enter contact number here"
          />
        </div>

        {/* Alternate */}
        <div className="form-group">
          <label>Alternate No.</label>
          <input
            type="text"
            placeholder="Enter alternate number here"
          />
        </div>

        {/* Residential Proof */}
        <div className="form-group" ref={dropdownRef}>
          <label>
            Residential Proof <span className="required">*</span>
          </label>

          <div
            className="custom-select"
            onClick={() => setProofOpen(!proofOpen)}
          >
            <span className={selectedProof ? "selected" : "placeholder"}>
  {selectedProof || "Select residential proof"}
</span>
            <i className={`chevron ${proofOpen ? "open" : ""}`} />
          </div>

          {proofOpen && (
            <div className="custom-select-menu">
              {RESIDENTIAL_PROOFS.map((item) => (
                <div
                  key={item}
                  className="custom-option"
                  onClick={() => {
                    setSelectedProof(item);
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
          <label>
            Upload ID Proof <span className="required">*</span>
          </label>
          <div className="upload-box">
            Drop document here (JPG, PNG, PDF)
          </div>
        </div>

        {/* Email */}
        <div className="form-group">
          <label>
            Email Address <span className="required">*</span>
          </label>
          <input
            type="email"
            placeholder="Enter email address here"
          />
        </div>

        {/* Address */}
        <div className="form-group full">
          <label>
            Residential Address <span className="required">*</span>
          </label>
          <textarea
            rows="3"
            placeholder="Enter residential address here"
          />
        </div>

      </div>
    </div>
  );
};

export default OwnershipDetails;
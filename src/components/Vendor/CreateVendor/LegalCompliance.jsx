import React, { useState, useRef, useEffect } from "react";
import "./OwnershipDetails.css";

const RESIDENTIAL_PROOFS = [
  "Voter Id card",
  "Aadhaar Card",
  "Pan Card",
  "Passport",
];

const OwnershipDetails = () => {
  const [proof, setProof] = useState("Voter Id card");
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="vendor-form-card">
      <h3 className="vendor-form-title">Ownership Details</h3>

      <div className="vendor-form-grid">
        {/* Ownership Photo */}
        <div className="form-group">
          <label>
            Ownership Photo <span className="required">*</span>
          </label>
          <div className="upload-box">Drop Photo Here (JPG, PNG, PDF)</div>
        </div>

        <div className="form-group">
          <label>
            Authorized Person Name <span className="required">*</span>
          </label>
          <input type="text" defaultValue="William John Sharp" />
        </div>

        <div className="form-group">
          <label>
            Designation <span className="required">*</span>
          </label>
          <input type="text" defaultValue="ReactJS" />
        </div>

        <div className="form-group">
          <label>
            Contact No. <span className="required">*</span>
          </label>
          <input type="text" defaultValue="+91 0123456789" />
        </div>

        <div className="form-group">
          <label>Alternate No.</label>
          <input type="text" defaultValue="+91 0123456789" />
        </div>

        {/* Residential Proof Dropdown */}
        <div className="form-group" ref={dropdownRef}>
          <label>
            Residential Proof <span className="required">*</span>
          </label>

          <div
            className="custom-select"
            onClick={() => setOpen(!open)}
          >
            <span>{proof}</span>
            <span className={`arrow ${open ? "open" : ""}`}>⌄</span>
          </div>

          {open && (
            <div className="custom-dropdown">
              {RESIDENTIAL_PROOFS.map((item) => (
                <div
                  key={item}
                  className={`dropdown-item ${
                    proof === item ? "active" : ""
                  }`}
                  onClick={() => {
                    setProof(item);
                    setOpen(false);
                  }}
                >
                  {item}
                  {proof === item && <span className="dot" />}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="form-group">
          <label>
            Upload Id Proof <span className="required">*</span>
          </label>
          <div className="upload-box">Drop Your Document</div>
        </div>

        <div className="form-group">
          <label>
            Email Address <span className="required">*</span>
          </label>
          <input type="email" defaultValue="williamsharp4157@gmail.com" />
        </div>

        <div className="form-group full">
          <label>
            Residential Address <span className="required">*</span>
          </label>
          <textarea
            rows="3"
            defaultValue="914, 9th Floor, Maple Trade Center, Sal Hospital Road, Nr Surdhara Circle, Thaltej, Ahmedabad-380052, Gujarat"
          />
        </div>
      </div>
    </div>
  );
};

export default OwnershipDetails;

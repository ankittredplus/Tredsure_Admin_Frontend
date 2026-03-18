import React from "react";
import "./LegalCompliance.css";
import PanIcon from "../../../assets/images/pan.png";
import GstIcon from "../../../assets/images/gst.png";
import CinIcon from "../../../assets/images/upload.png";
import UdyamIcon from "../../../assets/images/upload.png";
import DinIcon from "../../../assets/images/upload.png";
import TinIcon from "../../../assets/images/upload.png";

const LegalCompliance = ({ formData, setFormData, errors, setErrors }) => {

  return (
    <div className="vendor-form-card">
      <h3 className="vendor-form-title">Legal Compliance</h3>

      <div className="vendor-form-grid">

{/* PAN Number */}
<div className="form-group">
  <label>PAN Number <span className="required">*</span></label>

  <div className="input-with-icon">
    <img src={PanIcon} alt="icon" />

    <input
      type="text"
      placeholder="Enter PAN Number Here"
      value={formData.panNumber || ""}
      className={errors.panNumber ? "input-error" : ""}
      onChange={(e) => {
        const value = e.target.value.toUpperCase().slice(0, 10);

        setFormData({
          ...formData,
          panNumber: value
        });

        // PAN validation
        const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;

        setErrors((prev) => ({
          ...prev,
          panNumber:
            value.length === 10 && !panRegex.test(value)
              ? "Enter valid PAN number"
              : ""
        }));
      }}
    />
  </div>

  {errors.panNumber && <small className="error">{errors.panNumber}</small>}
</div>

{/* GST Number */}
<div className="form-group">
  <label>GST Number <span className="required">*</span></label>

  <div className="input-with-icon">
    <img src={GstIcon} alt="icon" />

    <input
      type="text"
      placeholder="Enter GST Number Here"
      value={formData.gstNumber || ""}
      className={errors.gstNumber ? "input-error" : ""}
      onChange={(e) => {
        const value = e.target.value.toUpperCase().slice(0, 15);

        setFormData({
          ...formData,
          gstNumber: value
        });

        const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;

        setErrors((prev) => ({
          ...prev,
          gstNumber:
            value.length === 15 && !gstRegex.test(value)
              ? "Enter valid GST number"
              : ""
        }));
      }}
    />
  </div>

  {errors.gstNumber && <small className="error">{errors.gstNumber}</small>}
</div>

{/* CIN Number */}
<div className="form-group">
  <label>CIN Number <span className="required">*</span></label>

  <div className="input-with-icon">
    <img src={CinIcon} alt="icon" />

    <input
      type="text"
      placeholder="Enter CIN Number Here"
      value={formData.cinNumber || ""}
      className={errors.cinNumber ? "input-error" : ""}
      onChange={(e) => {
        const value = e.target.value.toUpperCase().slice(0, 21);

        setFormData({
          ...formData,
          cinNumber: value
        });

        setErrors((prev) => ({
          ...prev,
          cinNumber: ""
        }));
      }}
    />
  </div>

  {errors.cinNumber && <small className="error">{errors.cinNumber}</small>}
</div>

{/* Udyam Registration Number */}
<div className="form-group">
  <label>Udyam Registration Number <span className="required">*</span></label>

  <div className="input-with-icon">
    <img src={UdyamIcon} alt="icon" />

    <input
      type="text"
      placeholder="Enter Udyam Registration Number Here"
      value={formData.udyamRegistrationNumber || ""}
      className={errors.udyamRegistrationNumber ? "input-error" : ""}
      onChange={(e) => {
        const value = e.target.value.toUpperCase();

        setFormData({
          ...formData,
          udyamRegistrationNumber: value
        });

        setErrors((prev) => ({
          ...prev,
          udyamRegistrationNumber: ""
        }));
      }}
    />
  </div>

  {errors.udyamRegistrationNumber && (
    <small className="error">{errors.udyamRegistrationNumber}</small>
  )}
</div>

{/* DIN Number */}
<div className="form-group">
  <label>DIN Number <span className="required">*</span></label>

  <div className="input-with-icon">
    <img src={DinIcon} alt="icon" />

    <input
      type="text"
      placeholder="Enter DIN Number Here"
      value={formData.dinNumber || ""}
      className={errors.dinNumber ? "input-error" : ""}
      onChange={(e) => {
        const value = e.target.value.replace(/\D/g, "").slice(0, 8);

        setFormData({
          ...formData,
          dinNumber: value
        });

        setErrors((prev) => ({
          ...prev,
          dinNumber:
            value.length !== 8 ? "DIN must be 8 digits" : ""
        }));
      }}
    />
  </div>

  {errors.dinNumber && <small className="error">{errors.dinNumber}</small>}
</div>

{/* TIN Number */}
<div className="form-group">
  <label>TIN Number <span className="required">*</span></label>

  <div className="input-with-icon">
    <img src={TinIcon} alt="icon" />

    <input
      type="text"
      placeholder="Enter TIN Number Here"
      value={formData.tinNumber || ""}
      className={errors.tinNumber ? "input-error" : ""}
      onChange={(e) => {
        const value = e.target.value;

        setFormData({
          ...formData,
          tinNumber: value
        });

        setErrors((prev) => ({
          ...prev,
          tinNumber: ""
        }));
      }}
    />
  </div>

  {errors.tinNumber && <small className="error">{errors.tinNumber}</small>}
</div>

      </div>
    </div>
  );
};

export default LegalCompliance;
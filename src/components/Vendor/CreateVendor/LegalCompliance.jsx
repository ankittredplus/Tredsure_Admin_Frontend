import React from "react";
import "./LegalCompliance.css";
import PanIcon from "../../../assets/images/pan.png";
import GstIcon from "../../../assets/images/gst.png";
import CinIcon from "../../../assets/images/upload.png";
import UdyamIcon from "../../../assets/images/upload.png";
import DinIcon from "../../../assets/images/upload.png";
import TinIcon from "../../../assets/images/upload.png";

const LegalCompliance = ({ formData, setFormData }) => {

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
      onChange={(e) =>
        setFormData({
          ...formData,
          panNumber: e.target.value.toUpperCase().slice(0, 10)   // optional: auto uppercase
        })
      }
    />
  </div>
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
      onChange={(e) =>
        setFormData({
          ...formData,
          gstNumber: e.target.value.toUpperCase().slice(0, 15)
        })
      }
    />
  </div>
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
      onChange={(e) =>
        setFormData({
          ...formData,
          cinNumber: e.target.value.toUpperCase().slice(0, 15)
        })
      }
    />
  </div>
</div>

{/* Udyam Registration Number */}
<div className="form-group">
  <label>Udyam Registration Number <span className="required">*</span></label>

  <div className="input-with-icon">
    <img src={UdyamIcon} alt="icon" />

    <input
      type="text"
      placeholder="Enter Udyam Registration Number Here"
      value={formData.udyamNumber || ""}
      onChange={(e) =>
        setFormData({
          ...formData,
          udyamNumber: e.target.value.toUpperCase()
        })
      }
    />
  </div>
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
      onChange={(e) =>
        setFormData({
          ...formData,
          dinNumber: e.target.value
        })
      }
    />
  </div>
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
      onChange={(e) =>
        setFormData({
          ...formData,
          tinNumber: e.target.value
        })
      }
    />
  </div>
</div>

      </div>
    </div>
  );
};

export default LegalCompliance;
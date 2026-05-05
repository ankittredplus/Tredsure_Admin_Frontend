import { useState } from "react";
import "../Settings.css";
import CrossIcon from "@assets/images/cross.png";

export default function Contact() {
  // state
  const [form1, setForm1] = useState({ email: "", phone: "" });
  const [form2, setForm2] = useState({ email: "", phone: "", address: "" });
  const [extraAddresses, setExtraAddresses] = useState([]);
  const [errors1, setErrors1] = useState({});
  const [errors2, setErrors2] = useState({});

  // regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^[0-9]{10}$/;

  // ===== VALIDATION =====
  const validateForm1 = () => {
    let err = {};

    if (!form1.email) err.email = "Email is required";
    else if (!emailRegex.test(form1.email))
      err.email = "Invalid email";

    if (!form1.phone) err.phone = "Phone is required";
    else if (!phoneRegex.test(form1.phone))
      err.phone = "Phone must be 10 digits";

    setErrors1(err);
    return Object.keys(err).length === 0;
  };

  const validateForm2 = () => {
    let err = {};

    if (!form2.email) err.email = "Email is required";
    else if (!emailRegex.test(form2.email))
      err.email = "Invalid email";

    if (!form2.phone) err.phone = "Phone is required";
    else if (!phoneRegex.test(form2.phone))
      err.phone = "Phone must be 10 digits";

    if (!form2.address) err.address = "Address is required";

    setErrors2(err);
    return Object.keys(err).length === 0;
  };

  // ===== HANDLERS =====
  const handleSave1 = () => {
    if (validateForm1()) {
      console.log("Form1 valid", form1);
    }
  };

  const handleSave2 = () => {
    if (validateForm2()) {
      console.log("Form2 valid", form2);
    }
  };

  const handleAddAddress = () => {
    setExtraAddresses([...extraAddresses, ""]);
  };

  const handleExtraAddressChange = (index, value) => {
    const updated = [...extraAddresses];
    updated[index] = value;
    setExtraAddresses(updated);
  };

  const handleRemoveAddress = (index) => {
    const updated = extraAddresses.filter((_, i) => i !== index);
    setExtraAddresses(updated);
  };

  return (
    <div className="contact-container">
      
      {/* CARD 1 */}
      <div className="contact-card">
        <h3 className="contact-title">Add a App Help and Support Details</h3>

        <label>Email</label>
        <input
          className="contact-input"
          value={form1.email}
          onChange={(e) =>
            setForm1({ ...form1, email: e.target.value })
          }
        />
        {errors1.email && (
          <p className="contact-error">{errors1.email}</p>
        )}

        <label>Phone Number</label>
        <input
          className="contact-input"
          value={form1.phone}
          onChange={(e) =>
            setForm1({ ...form1, phone: e.target.value })
          }
        />
        {errors1.phone && (
          <p className="contact-error">{errors1.phone}</p>
        )}

        <button className="contact-btn" onClick={handleSave1}>
          Save
        </button>
      </div>

      {/* CARD 2 */}
      <div className="contact-card">
        <h3 className="contact-title">Add a Web Get In Touch Details</h3>

        <label>Email</label>
        <input
          className="contact-input"
          value={form2.email}
          onChange={(e) =>
            setForm2({ ...form2, email: e.target.value })
          }
        />
        {errors2.email && (
          <p className="contact-error">{errors2.email}</p>
        )}

        <label>Phone Number</label>
        <input
          className="contact-input"
          value={form2.phone}
          onChange={(e) =>
            setForm2({ ...form2, phone: e.target.value })
          }
        />
        {errors2.phone && (
          <p className="contact-error">{errors2.phone}</p>
        )}

        <label>Address</label>
        <textarea
          className="contact-textarea"
          value={form2.address}
          onChange={(e) => setForm2({ ...form2, address: e.target.value })}
        />
        {errors2.address && (
          <p className="contact-error">{errors2.address}</p>
        )}

        {/* Extra addresses appear here on each click */}
        {extraAddresses.map((addr, index) => (
          <div key={index} className="extra-address-wrapper">
            <textarea
              className="contact-textarea"
              value={addr}
              onChange={(e) => handleExtraAddressChange(index, e.target.value)}
            />
            <img
              src={CrossIcon}
              className="extra-address-remove"
              onClick={() => handleRemoveAddress(index)}
              alt="remove"
            />
          </div>
        ))}

        <div className="contact-btn-row">
          <button className="contact-btn" onClick={handleSave2}>
            Save
          </button>
          <button className="contact-btn secondary" onClick={handleAddAddress}>
            Add Address
          </button>
        </div>
      </div>

      {/* CARD 3 (unchanged) */}
      <div className="contact-card">
        <h3 className="contact-title">
          Live Contact Us and Help & Support Details
        </h3>

        <div className="contact-info-wrapper">
          <div className="contact-info-box">
            <p className="info-title">Get In Touch</p>
            <p className="info-sub">For Website</p>
            <p className="info-text">info@tredsure.com</p>
            <p className="info-text">+91 9898807488</p>
            <p className="info-text">Maple Trade Center, Sal Hospital Road, Nr Surdhara Circle, Thaltej, Ahmedabad-380052, Gujarat</p>
          </div>

          <div className="contact-info-box">
            <p className="info-title">Help & Support</p>
            <p className="info-sub">For Mobile Application</p>
            <p className="info-text">support@tredsure.com</p>
            <p className="info-text">+91 9898807488</p>
            <p className="info-text">Maple Trade Center, Sal Hospital Road, Nr Surdhara Circle, Thaltej, Ahmedabad-380052, Gujarat</p>
          </div>
        </div>
      </div>
    </div>
  );
}
import React from "react";
import "./ContactSupport.css";
import { Phone, Mail } from "lucide-react";

const ContactSupport = () => {
  return (
    <div className="cs-page">

      {/* CARDS WRAPPER */}
      <div className="cs-grid">

        {/* DIGIO */}
        <div className="cs-card">
          <p className="cs-label">Digio Contact</p>

          <div className="cs-input">
            <Phone size={16} />
            <span>+91 1234567890</span>
          </div>

          <div className="cs-input cs-mail-row">
            <div className="cs-mail-left">
              <Mail size={16} />
              <span>ceo@tredsure.com</span>
            </div>
            <button className="cs-mail-btn">Mail Now</button>
          </div>
        </div>

        {/* CASTLER */}
        <div className="cs-card">
          <p className="cs-label">Castler Contact</p>

          <div className="cs-input">
            <Phone size={16} />
            <span>+91 1234567890</span>
          </div>

          <div className="cs-input cs-mail-row">
            <div className="cs-mail-left">
              <Mail size={16} />
              <span>ceo@tredsure.com</span>
            </div>
            <button
              className="cs-mail-btn"
              onClick={() => window.location.href = "mailto:ceo@tredsure.com"}
            >
              Mail Now
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ContactSupport;
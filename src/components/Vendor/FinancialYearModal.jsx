import React, { useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./FinancialYearModal.css";
const FinancialYearModal = ({ open, onClose }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const popoverRef = useRef(null);

  // 👇 CLOSE ON OUTSIDE CLICK
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(event.target)
      ) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  if (!open) return null;

  const handleSelectYear = (year) => {
    onClose();
    navigate(`/vendor/assured-vendors/${id}/financials/${year}`);
  };

return (
  <div className="financial-modal-overlay">
    <div className="financial-modal" ref={popoverRef}>
      <h3 className="financial-modal-title">Current Financial Record</h3>

      <div className="financial-year-list">
        <span
          className="year-pill active"
          onClick={() => handleSelectYear("2025-26")}
        >
          2025-26
        </span>
      </div>

      <h4 className="financial-subtitle">Past Financial Record</h4>

      <div className="financial-year-list">
        {["2022-23", "2023-24", "2024-25"].map((year) => (
          <span
            key={year}
            className="year-pill"
            onClick={() => handleSelectYear(year)}
          >
            {year}
          </span>
        ))}
      </div>
    </div>
  </div>
);
};

export default FinancialYearModal;
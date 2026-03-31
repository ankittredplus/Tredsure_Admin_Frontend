import React, { useEffect, useRef, useState } from "react";
import "./FinancialYearModal.css";

const FinancialYearModal = ({ open, onClose, anchorRef,onSelectYear  }) => {
  const popoverRef = useRef(null);

  const [position, setPosition] = useState({
    top: 0,
    left: 0,
  });
  useEffect(() => {
    const updatePosition = () => {
      if (anchorRef?.current) {
        const rect = anchorRef.current.getBoundingClientRect();

        const modalWidth = Math.min(460, window.innerWidth - 16);
        const adjustedOffset = modalWidth / 2 + 60;

        const left = rect.left + rect.width / 2 - adjustedOffset;

        setPosition({
          top: rect.bottom + 20,
          left: Math.max(
            8,
            Math.min(left, window.innerWidth - modalWidth - 8)
          ),
        });
      }
    };

    if (open) updatePosition();

    window.addEventListener("resize", updatePosition);
    return () => window.removeEventListener("resize", updatePosition);
  }, [open, anchorRef]);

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
  onSelectYear(year);
};

  return (
    <div className="financial-modal-overlay">
      <div
        className="financial-modal"
        ref={popoverRef}
        style={{
          position: "fixed",
          top: position.top,
          left: position.left,
        }}
      >
        <h3 className="financial-modal-title">
          Current Year Record
        </h3>

        <div className="financial-year-list">
          <span
            className="year-pill active"
            onClick={() => handleSelectYear("2025-26")}
          >
            2025-26
          </span>
        </div>

        <h4 className="financial-subtitle">
          Past Year Record
        </h4>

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
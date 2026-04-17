import React, { useState, useRef, useEffect } from "react";
import "./CustomDropdown.css";

const CustomDropdown = ({
  value,
  options = [],
  onChange,
  addLabel,
}) => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="custom-dropdown" ref={dropdownRef}>
      {/* Selected */}
      <div
        className="dropdown-selected"
        onClick={() => setOpen((prev) => !prev)}
      >
        <span>{value}</span>
        <span className={`arrow ${open ? "open" : ""}`}>▾</span>
      </div>

      {/* Options */}
      {open && (
        <div className="dropdown-menu">
          {options.map((item) => (
            <div
              key={item}
              className="dropdown-item"
              onClick={() => {
                onChange(item);
                setOpen(false);
              }}
            >
              <span>{item}</span>
              <span className={`dot ${value === item ? "active" : ""}`} />
            </div>
          ))}

          {addLabel && (
            <div className="dropdown-add">
              <input placeholder={addLabel} />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CustomDropdown;

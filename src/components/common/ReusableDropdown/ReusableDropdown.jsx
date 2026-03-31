import React, { useState, useRef, useEffect } from "react";
import "./ReusableDropdown.css";
import ArrowIcon from "../../../assets/images/downwardarrow.png";
const ReusableDropdown = ({
  value,
  options = [],
  onChange,
  placeholder = "Select",
  labelKey = "label",
  valueKey = "value",
  disabled = false,
 className = "",
 addOptionLabel,
 onAddOptionClick,
}) => {
  const [open, setOpen] = useState(false);
  const [newValue, setNewValue] = useState("");
  const dropdownRef = useRef(null);
  const selected = options.find(
    (opt) => opt[valueKey] === value
  );

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!dropdownRef.current?.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      className={`rd-container ${disabled ? "rd-disabled" : ""} ${className}`}
      ref={dropdownRef}
    >
      {/* Selected Field */}
      <div
        className={`rd-selected ${!selected ? "placeholder" : ""}`}
        onClick={() => !disabled && setOpen(!open)}
      >
        {selected ? selected[labelKey] : placeholder}
        <span className={`rd-arrow ${open ? "open" : ""}`}>⌄</span>
      </div>

      {/* Dropdown Menu */}
{open && (
  <div className="rd-menu">
    
    {/* OPTIONS */}
 {options.map((opt) => (
      <div
  key={opt[valueKey]}
  className={`rd-item ${
    value === opt[valueKey] ? "active" : ""
  }`}
  onClick={() => {
    onChange(opt[valueKey]);
    setOpen(false);
  }}
>
  {opt[labelKey]}
</div>
    ))}

    {/* ✅ ADD INPUT INSIDE DROPDOWN */}
    {addOptionLabel && (
      <div className="rd-add-inline" onClick={(e) => e.stopPropagation()}>
        <input
          type="text"
          value={newValue}
          placeholder={addOptionLabel}
          onChange={(e) => setNewValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && newValue.trim()) {
              onAddOptionClick && onAddOptionClick(newValue);
              setNewValue("");
            }
          }}
        />
      </div>
    )}

  </div>
)}
    </div>
  );
};

export default ReusableDropdown;
import "./ReusableDropdown.css";
import React, { useState, useRef, useEffect } from "react";

const ReusableDropdown = ({
  value,
  options = [],
  onChange,
  placeholder = "Select",
  labelKey = "label",
  valueKey = "value",
  disabled = false,
  isMulti = false,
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
        className={`rd-selected ${isMulti
            ? (!value || value.length === 0 ? "placeholder" : "")
            : (!selected ? "placeholder" : "")
          }`}
        onClick={() => !disabled && setOpen(!open)}
      >
        {
          isMulti
            ? Array.isArray(value) && value.length > 0
              ? value.length > 1
                ? `${value.length} selected`
                : options
                  .filter(opt => Array.isArray(value) && value.includes(opt[valueKey]))
                  .map(opt => opt[labelKey])
                  .join(", ")
              : placeholder
            : selected
              ? selected[labelKey]
              : placeholder
        }
        <span className={`rd-arrow ${open ? "open" : ""}`}>⌄</span>
      </div>

      {/* Dropdown Menu */}
      {open && (
        <div className="rd-menu">

          {/* OPTIONS */}
          {options.map((opt) => (
            <div
              key={opt[valueKey]}
              className={`rd-item ${isMulti
                  ? (Array.isArray(value) && value.includes(opt[valueKey])) ? "active" : ""
                  : value === opt[valueKey] ? "active" : ""
                }`}
              onClick={() => {
                if (isMulti) {
                  if (Array.isArray(value) && value.includes(opt[valueKey])) {
                    onChange(value.filter(v => v !== opt[valueKey]));
                  } else {
                    onChange([...(value || []), opt[valueKey]]);
                  }
                } else {
                  onChange(opt[valueKey]);
                  setOpen(false);
                }
              }}
            >
              {isMulti && (
                <input
                  type="checkbox"
                  checked={Array.isArray(value) && value.includes(opt[valueKey])}
                  readOnly
                />
              )}
              {opt[labelKey]}
            </div>
          ))}

          {/*  ADD INPUT INSIDE DROPDOWN */}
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
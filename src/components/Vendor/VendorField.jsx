import React from "react";

const VendorField = ({ label, value, isEdit, onChange }) => {
  return (
    <div className="vendor-field">
      <span>{label}</span>

      {isEdit ? (
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="vendor-input"
        />
      ) : (
        <p>{value}</p>
      )}
    </div>
  );
};

export default VendorField;
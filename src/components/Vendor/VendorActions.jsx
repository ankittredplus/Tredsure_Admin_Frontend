import React from "react";
import { FiEye, FiEdit2, FiTrash2 } from "react-icons/fi";
import { useNavigate, useLocation } from "react-router-dom";

const VendorActions = ({ vendorId }) => {
  const navigate = useNavigate();
  const location = useLocation();

  // safer extraction
  const match = location.pathname.match(
    /vendor\/(assured-vendors|unassured-vendors|blacklisted-vendors)/
  );
  const vendorType = match ? match[1] : "assured-vendors";

  return (
    <div className="vendor-actions">
      <span className="action-btn edit">
        <FiEdit2 />
      </span>

      <span
        className="action-btn view"
        onClick={() => navigate(`/vendor/${vendorType}/${vendorId}`)}
      >
        <FiEye />
      </span>

      <span className="action-btn delete">
        <FiTrash2 />
      </span>
    </div>
  );
};

export default VendorActions;
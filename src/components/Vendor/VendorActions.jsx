import React from "react";
import { FiEye, FiEdit2, FiTrash2 } from "react-icons/fi";
import { useNavigate, useLocation } from "react-router-dom";

const VendorActions = ({ vendorId, onDelete }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const match = location.pathname.match(
        /vendor\/(assured-vendors|unassured-vendors|blacklisted-vendors)/
    );
    const vendorType = match ? match[1] : "assured-vendors";
    const handleDelete = () => {
      onDelete?.(vendorId); 
    };
  return (
    <div className=" vendor-actions">
      <span className="action-btn edit"
        onClick={() => navigate(`/vendors/edit/${vendorId}`)}      >
        <FiEdit2 />
      </span>

      <span
        className="action-btn view"
        onClick={() => navigate(`/vendor/${vendorType}/${vendorId}`)}
      >
        <FiEye />
      </span>

      <span 
        className="action-btn delete"
        onClick={handleDelete}
      >
        <FiTrash2 />
      </span>
    </div>
  );
};

export default VendorActions;
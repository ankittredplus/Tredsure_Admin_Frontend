import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import EditIcon from "../../assets/images/edit.png";
import DeleteIcon from "../../assets/images/delete.png";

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
    <>
      <img
        src={EditIcon}
        alt="edit"
        className="action-icon"
        onClick={() => navigate(`/vendors/edit/${vendorId}`)}
      />         
      <span
        className="view-icon"
        onClick={() => navigate(`/vendor/${vendorType}/${vendorId}`)}
        style={{ cursor: "pointer" }}
      >
        👁
      </span>
      <img
        src={DeleteIcon}
        alt="delete"
        className="action-icon"
        onClick={handleDelete}
      />
    </>
  );
};

export default VendorActions;
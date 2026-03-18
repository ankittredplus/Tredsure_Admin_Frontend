import React from "react";
import "./DocumentApprovalModal.css";

const DocumentApprovalModal = ({ open, onClose, errors, setErrors }) => {
  if (!open) return null;

  return (
    <div className="approval-overlay">
      <div className="approval-modal">
        <h3>Document Approval</h3>

        <div className="approval-table">
          <div className="approval-row header">
            <span>File</span>
            <span>Approver</span>
          </div>

          <div className="approval-row">
            <span>Company Information & KYC</span>
            <button>Ankit Mishra</button>
          </div>

          <div className="approval-row">
            <span>KYB Documents</span>
            <button>Ankit Mishra</button>
          </div>

          <div className="approval-row">
            <span>KYC Documents</span>
            <button>Ankit Mishra</button>
          </div>

          <div className="approval-row">
            <span>Legal & Statutory Declarations</span>
            <button>Ankit Mishra</button>
          </div>

          <div className="approval-row">
            <span>Financials Documents</span>
            <button>Ankit Mishra</button>
          </div>
        </div>

        <div className="approval-actions">
          <button className="btn-cancel" onClick={onClose}>
            Cancel
          </button>
          <button className="btn-submit">Submit</button>
        </div>
      </div>
    </div>
  );
};

export default DocumentApprovalModal;

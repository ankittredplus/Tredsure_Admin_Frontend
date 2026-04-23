import React from "react";
import "./WithdrawalModal.css";

const WithdrawalModal = ({ open, onClose, type  }) => {
  if (!open) return null;

  return (
    <div className="withdrawal-overlay" onClick={onClose}>
      <div
        className="withdrawal-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="withdrawal-title">
          {type === "cancel"
            ? "Reason for Cancellation"
            : "Reason for Vendor Fund Withdrawal"}
        </h2>
          
        <textarea
          className="withdrawal-textarea"
          placeholder={ "Type your reason" }
        />

        <div className="withdrawal-actions">
          <button className="withdraw-submit">Submit</button>
          <button className="withdraw-cancel" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default WithdrawalModal;
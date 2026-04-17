import React from "react";
import "./common/WithdrawalModal/WithdrawalModal.css";

const FinancialDocumentsModal = ({ open, onClose }) => {
  if (!open) return null;

  const documents = [
    "3 Years P&L statements",
    "3 Years Balance sheets",
    "3 Years ITR",
    "6 Month Bank Statements",
    "Sanction Letters",
    "Upcoming 2-Year Projection",
    "Director’s Net Worth Certification",
    "Company Net Worth Certification",
    "TredSure Score Document",
  ];

  return (
    <div className="withdrawal-overlay" onClick={onClose}>
      <div
        className="withdrawal-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="withdrawal-title">
          Financials Documents
        </h2>

        <div className="doc-grid">
          {documents.map((doc, index) => (
            <label key={index} className="doc-pill">
              <input type="file" hidden />
              <span className="doc-icon">📄</span>
              <span className="doc-text">{doc}</span>
            </label>
          ))}
        </div>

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

export default FinancialDocumentsModal;
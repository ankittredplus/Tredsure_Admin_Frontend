import React, { useState } from "react"; 
import uploadIcon from "@assets/images/upload.png";
import "@components/common/WithdrawalModal/WithdrawalModal.css";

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
  const [selectedFiles, setSelectedFiles] = useState({});
  const handleFileChange = (index, file) => {
    setSelectedFiles((prev) => ({
      ...prev,
      [index]: file,
    }));
  };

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
              <input
                type="file"
                hidden
                onChange={(e) => handleFileChange(index, e.target.files[0])}
              />
              <img src={uploadIcon} alt="upload" className="doc-icon" />
              <span
                className={`doc-text ${selectedFiles[index] ? "uploaded" : "placeholder"
                  }`}
              >
                {selectedFiles[index]?.name || doc}
              </span>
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
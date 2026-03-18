import React from "react";
import { FiX, FiFileText } from "react-icons/fi";
import "./FinancialFilesModal.css";
import DownloadIcon from "../../assets/images/download.png";
const mockFiles = [
  "Company/Factory Photographs",
  "Authorized Person Photo",
  "Product catalogues",
  "Certificate of Incorporation",
  "PAN Cards of all Directors",
  "Director & Shareholding Details on Company Letterhead",
];

const FinancialFilesModal = ({ open, category, onClose }) => {
  if (!open) return null;

  return (
<div className="modal-overlay" onClick={onClose}>
<div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{category}</h3>
          <FiX className="close-icon" onClick={onClose} />
        </div>

        <div className="modal-body">
          {mockFiles.map((file, index) => (
            <div key={index} className="file-row">

              <div className="file-left">
                <div className="file-icon">
                  <FiFileText />
                </div>

                <div className="file-info">
                  <p className="file-name">{file}</p>
                  <span className="file-size">Size : 748KB</span>
                </div>
              </div>

<button className="download-btn">
  <img src={DownloadIcon} alt="download" />
</button>

            </div>
          ))}
        </div>

      </div>

    </div>
  );
};

export default FinancialFilesModal;
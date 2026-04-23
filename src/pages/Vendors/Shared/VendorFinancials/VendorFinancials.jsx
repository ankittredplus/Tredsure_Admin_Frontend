import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { FiEye } from "react-icons/fi";
import "./VendorFinancials.css";
import FinancialFilesModal from "@components/Vendor/Modals/FinancialFilesModal/FinancialFilesModal";
import DownloadIcon from "@assets/images/download.png";

const mockData = [
  {
    id: 1,
    category: "Company Information & KYC",
    files: 6,
    status: "Verified by Super Admin",
    updated: "02 Nov 2025",
  },
  {
    id: 2,
    category: "KYB Documents",
    files: 6,
    status: "Verified by Naveen Mali",
    updated: "02 Nov 2025",
  },
  {
    id: 3,
    category: "KYC Documents",
    files: 6,
    status: "Verified by Ankit Mishra",
    updated: "02 Nov 2025",
  },
  {
    id: 4,
    category: "Legal & Statutory Declarations",
    files: 4,
    status: "Verified by Ankit Mishra",
    updated: "02 Nov 2025",
  },
  {
    id: 5,
    category: "Financials Documents",
    files: 8,
    status: "Verified by Ankit Mishra",
    updated: "02 Nov 2025",
  },
  {
    id: 6,
    category: "Other Documents",
    files: 8,
    status: "Verified by Super Admin",
    updated: "02 Nov 2025",
  },
];

const VendorFinancials = () => {
  const { year } = useParams();
  const [openFiles, setOpenFiles] = useState(false);
  const [activeCategory, setActiveCategory] = useState("");

  return (
    <div className="vendor-financials-page">

      <div className="financials-wrapper">

        <div className="financials-row">

          {/* TABLE (80%) */}
          <div className="vendor-financials-table">
            <div className="financials-table-header">
              <span>Sr no.</span>
              <span>Category</span>
              <span>Files</span>
              <span>Status</span>
              <span>Updated date</span>
              <span>Action</span>
            </div>

            {mockData.map((row) => (
              <div key={row.id} className="financials-table-row">
                <span>{String(row.id).padStart(2, "0")}</span>
                <span>{row.category}</span>
                <span>{row.files}</span>
                <span>{row.status}</span>
                <span>{row.updated}</span>

                <span className="action-icons">
                  <FiEye
                    onClick={() => {
                      setActiveCategory(row.category);
                      setOpenFiles(true);
                    }}
                  />
                  <img src={DownloadIcon} alt="download" className="download-icon" />
                </span>
              </div>
            ))}
          </div>

          {/* BUTTON (20%) */}
          <div className="quick-note-container">
            <button className="quick-note-btn">
              Send a Quick Note
            </button>
          </div>

        </div>

      </div>

      <FinancialFilesModal
        open={openFiles}
        category={activeCategory}
        onClose={() => setOpenFiles(false)}
      />

    </div>
  );
};

export default VendorFinancials;
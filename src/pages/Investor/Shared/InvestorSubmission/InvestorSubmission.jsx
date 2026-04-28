import "./InvestorSubmission.css";
import DownloadIcon from "@assets/images/download.png";
import { useState, useEffect, useRef } from "react";

const InvestorSubmission = () => {
  const [rows, setRows] = useState([
    { id: "01", category: "Registration Certificate", date: "02 Nov 2025", status: "Select" },
    { id: "02", category: "Company PAN Card", date: "02 Nov 2025", status: "Select" },
    { id: "03", category: "Resolution Passed Document", date: "02 Nov 2025", status: "Select" },
    { id: "04", category: "GST Number Proof", date: "02 Nov 2025", status: "Select" },
  ]);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [activeRow, setActiveRow] = useState(null);
  const [reason, setReason] = useState("");
  const dropdownRef = useRef(null);
  const [errorMsg, setErrorMsg] = useState("");
  const submitRejection = () => {
    if (!reason.trim()) {
      setErrorMsg("Please enter a reason for rejecting.");
      return;
    }
    setErrorMsg("");
    const updated = rows.map((r) =>
      r.id === activeRow ? { ...r, status: "Rejected" } : r
    );
    setRows(updated);
    setShowModal(false);
    setReason("");
  };
  const handleStatusChange = (value, rowId) => {
    if (value === "Rejected") {
      setActiveRow(rowId);
      setShowModal(true);
      return;
    }

    if (value === "Approved") {
      setRows(prev =>
        prev.map(r =>
          r.id === rowId ? { ...r, status: "Approved" } : r
        )
      );
    }
  };
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  return (
    <div className="investor-submission-page">
      <div className="submission-card" ref={dropdownRef}>
        <table>
          <thead>
            <tr>
              <th>Sr no.</th>
              <th>Category</th>
              <th>Updated date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>{row.id}</td>
                <td>{row.category}</td>
                <td>{row.date}</td>
                <td>
                  {row.status === "Approved" && (
                    <span className="status-pill approved">Approved</span>
                  )}
                  {row.status === "Rejected" && (
                    <span className="status-pill rejected">Rejected</span>
                  )}
                  {row.status === "Select" && (
                    <div className="submission-custom-select-wrapper">
                      <button
                        className="submission-custom-select-btn"
                        onClick={() => setOpenDropdown(openDropdown === row.id ? null : row.id)}
                      >
                        Select <span>▾</span>
                      </button>
                      {openDropdown === row.id && (
                        <div className="submission-custom-select-dropdown">
                          {["Approved", "Rejected"].map(opt => (
                            <div
                              key={opt}
                              className="submission-custom-select-option"
                              onClick={() => { handleStatusChange(opt, row.id); setOpenDropdown(null); }}
                            >
                              {opt}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </td>
                <td>
                  <img src={DownloadIcon} className="download-icon" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {showModal && (
        <div className="rejection-modal-overlay">
          <div className="rejection-modal">

            <h3>Reason for Rejection</h3>

            <div style={{ position: "relative" }}>
              <textarea
                placeholder="Type your reason"
                value={reason}
                onChange={(e) => { setReason(e.target.value); setErrorMsg(""); }}
                style={{ border: errorMsg ? "1px solid #ef4444" : "1px solid rgba(255,255,255,0.08)" }}
              />
              {errorMsg && (
                <p style={{ margin: "6px 0 0 0", color: "#ef4444", fontSize: "12px" }}>
                  {errorMsg}
                </p>
              )}
            </div>

            <div className="modal-actions">
              <button className="submit-btn" onClick={submitRejection}>
                Submit
              </button>
              <button
                className="cancel-btn"
                onClick={() => { setShowModal(false); setErrorMsg(""); }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default InvestorSubmission;

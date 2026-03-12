import "./InvestorSubmission.css";
import DownloadIcon from "../../assets/images/download.png";
import { useState } from "react";

const InvestorSubmission = () => {
  const [rows, setRows] = useState([
    { id: "01", category: "Registration Certificate", date: "02 Nov 2025", status: "Select" },
    { id: "02", category: "Company PAN Card", date: "02 Nov 2025", status: "Approved" },
    { id: "03", category: "Resolution Passed Document", date: "02 Nov 2025", status: "Select" },
    { id: "04", category: "GST Number Proof", date: "02 Nov 2025", status: "Select" },
  ]);
  const [showModal, setShowModal] = useState(false);
  const [activeRow, setActiveRow] = useState(null);
  const [reason, setReason] = useState("");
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

  const submitRejection = () => {
    const updated = rows.map((r) =>
      r.id === activeRow ? { ...r, status: "Rejected" } : r
    );
    setRows(updated);
    setShowModal(false);
    setReason("");
  };

  return (
    <div className="investor-submission-page">
      <div className="submission-card">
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
                      <select
                        className="status-select"
                        value={row.status}
                        onChange={(e) => handleStatusChange(e.target.value, row.id)}
                      >
                        <option>Select</option>
                        <option>Approved</option>
                        <option>Rejected</option>
                      </select>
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

      <textarea
        placeholder="Type your reason"
        value={reason}
        onChange={(e) => setReason(e.target.value)}
      />

      <div className="modal-actions">
        <button className="submit-btn" onClick={submitRejection}>
          Submit
        </button>
        <button
          className="cancel-btn"
          onClick={() => setShowModal(false)}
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

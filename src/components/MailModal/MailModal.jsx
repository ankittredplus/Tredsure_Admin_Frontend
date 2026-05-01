import "./MailModal.css";
import PenIcon from "../../assets/images/pen.png";
const MailModal = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div className="rdm-overlay">
      <div className="rdm-modal">

        {/* HEADER */}
        <div className="rdm-header">
          <h3 className="rdm-title">
            Quick Mail to Hitran Industries India Pvt Ltd
          </h3>

          <img src={PenIcon} alt="edit" className="rdm-pen-icon" />
        </div>

        {/* CONTENT */}
        <div className="rdm-content">

          <p className="rdm-subject">
            Subject: Repayment Reminder – Deal Completion
          </p>

          <p>Dear Sir/Madam,</p>

          <p>
            This is a gentle reminder regarding the repayment for the completed deal with
            <strong> Hitran Industries India Pvt Ltd.</strong>
          </p>

          <p>
            Repayment Date: <strong>13/11/2025</strong><br />
            Total Net Repayment Amount (After TDS Deduction):{" "}
            <strong>₹26,41,440.17</strong>
          </p>

          <p>
            Kindly ensure that the repayment is processed on or before the above-mentioned date.
          </p>

          {/* ESCROW */}
          <div className="rdm-section">
            <h4>Escrow account</h4>
            <ul>
              <li>
                Account Holder name: 
                <span className="rdm-bold"> Hitran Industries India Pvt Ltd.</span>
              </li>
              <li>
                Bank Name: 
                <span className="rdm-bold"> IDFC</span>
              </li>
              <li>
                Branch: 
                <span className="rdm-bold"> BKC-NAMAN CHAMBERS BRANCH</span>
              </li>
              <li>
                Bank Account Number: 
                <span className="rdm-bold"> 6000073101261</span>
              </li> 
              <li>
                IFSC Code: 
                <span className="rdm-bold"> IDFB0040101</span>
              </li>
            </ul>
          </div>

          {/* TABLE */}
          <div className="rdm-section">
            <h4>Investors for Tax deduction</h4>

            <div className="rdm-table-wrapper">
              <table className="rdm-table">
                <thead>
                  <tr>
                    <th>Sr No.</th>
                    <th>Investors Name</th>
                    <th>PAN Card</th>
                    <th>Invested Amount (₹)</th>
                    <th>TDS Applicable</th>
                    <th>TDS Amount (₹)</th>
                    <th>Total Overall Profit</th>
                  </tr>
                </thead>
                <tbody>
                  {Array.from({ length: 8 }).map((_, i) => (
                    <tr key={i}>
                      <td>{String(i + 1).padStart(2, "0")}</td>
                      <td>Dinjan Infotech Pvt Ltd </td>
                      <td>TRVO07896N</td>
                      <td>₹10,12,052.56</td>
                      <td>10%</td>
                      <td>780</td>
                      <td>₹10,12,052.56</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p>Thank you for your prompt attention to this matter.</p>
          <p>Best Regards,<br />Tred+ Team, Ahmedabad</p>

        </div>

        {/* FOOTER */}
        <div className="rdm-footer">
          <button className="rd-btn rd-btn-success">Confirm</button>
          <button className="rd-btn rdm-cancel" onClick={onClose}>
            Cancel
          </button>
        </div>

      </div>
    </div>
  );
};

export default MailModal;
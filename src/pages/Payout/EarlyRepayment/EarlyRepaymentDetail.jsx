import { useState } from "react";
import "../Repayment/RepaymentDetail.css";
import ArrowDown from "../../../assets/images/arrowdown.png";
import WithdrawalModal from "../../../components/Vendor/Modals/WithdrawalModal/WithdrawalModal";


const EarlyRepaymentDetail = () => {
    const [open, setOpen] = useState(false);
    const [withdrawOpen, setWithdrawOpen] = useState(false);
    const [showReferrals, setShowReferrals] = useState(true);
    const referralData = Array.from({ length: 5 }, (_, i) => ({
      id: i + 1,
      name: `Referrer ${i + 1}`,
      referrerCode: `REF${1000 + i}`,
      commission: 2000 + i * 100,
      refereeCode: `USER${2000 + i}`,
    }));
  return (
    <div className="rd-page">

      {/* ================= HEADER ================= */}
      <div className="rd-header">
        <div className="rd-header-left">
        </div>

        <div className="rd-header-right">
          <button className="rd-btn rd-btn-cancel" onClick={() => setWithdrawOpen(true)}>
            Cancel Repayment
          </button>
          <button className="rd-btn rd-btn-success" onClick={() => setOpen(true)}>
            Proceed to Repayment
          </button>
        </div>
        {open && (
          <div className="rd-modal-overlay">
            <div className="rd-modal">
                
              <h3 className="rd-modal-title">
                Repayment Disbursement Summary
              </h3>
                
              <div className="rd-modal-inner">
                {/* rows */}
                <div className="rd-row">
                  <span>Investor</span>
                  <span>Solanki Nimesh Rajendrabhai</span>
                  <span>₹12,22,000</span>
                  <span className="credit">Credit</span>
                </div>

                <div className="rd-row">
                  <span>Investor</span>
                  <span>Solanki Nimesh Rajendrabhai</span>
                  <span>₹12,22,000</span>
                  <span className="debit">Debit</span>
                </div>

                <div className="rd-row">
                  <span>Referral account</span>
                  <span>Aarav Raghavendra Sharma</span>
                  <span>₹12,22,000</span>
                  <span className="credit">Credit</span>
                </div>

                <div className="rd-row">
                  <span>Admin account</span>
                  <span>Platform Fee</span>
                  <span>₹12,22,000</span>
                  <span className="debit">Debit</span>
                </div>

                <div className="rd-row">
                  <span>Vendor account</span>
                  <span>Shanghai Electric India Private Limited</span>
                  <span>₹12,22,000</span>
                  <span className="credit">Credit</span>
                </div>              
              </div>
                
              <div className="rd-modal-actions">
                <button className="rd-btn rd-btn-success">
                  Yes, Disburse Repayment
                </button>
                <button
                  className="rd-btn rd-btn-cancel"
                  onClick={() => setOpen(false)}
                >
                  Cancel
                </button>
              </div>
                
            </div>
          </div>
        )}
      </div>

      {/* ================= SUMMARY GRID ================= */}
      <div className="rd-summary-grid">

        <div className="rd-card">
          <h3 className="rd-card-title">
            Financial Snapshot Report
          </h3>

          <div className="rd-card-header-row">
            <span>Description</span>
            <span>Amount (₹)</span>
          </div>

          <div className="rd-card-row">
            <span className="rd-label"> Total  Invested Amount</span>
            <span className="rd-value">₹25,536.81</span>
          </div>

          <div className="rd-card-row">
            <span className="rd-label">Net Interest With TDS</span>
            <span className="rd-value">₹25,536.81</span>
          </div>

          <div className="rd-card-row">
            <span className="rd-label">TDS Deduction Amount</span>
            <span className="rd-value">₹25,536.81</span>
          </div>

          <div className="rd-card-row">
            <span className="rd-label">Total Investor Amount After TDS</span>
            <span className="rd-value">₹25,536.81</span>
          </div>

          <div className="rd-card-row">
            <span className="rd-label">Platform Fees</span>
            <span className="rd-value">₹25,536.81</span>
          </div>

          <div className="rd-card-row">
            <span className="rd-label">Referral Commission</span>
            <span className="rd-value">₹25,536.81</span>
          </div>

          <div className="rd-total">
            <span className="rd-total-label">Return Amount</span>
            <span className="rd-total-value">₹3,01,808.22</span>
          </div>
        </div>

        <div className="rd-card">
          <h3 className="rd-card-title">Deal Details</h3>

          {/* TOP COMPANY INFO */}
          <div className="rd-deal-header">
            <div className="rd-deal-logo" />
            <div className="rd-deal-name">
              Shanghai Electric India Private Limited
            </div>
          </div>

          {/* GRID */}
          <div className="rd-deal-grid">

            <div className="rd-deal-box">
              <span className="rd-box-label">Exp. Net Yield</span>
              <span className="rd-box-value">11.05%</span>
            </div>

            <div className="rd-deal-box">
              <span className="rd-box-label">Exp. Gross Yield</span>
              <span className="rd-box-value">14.00%</span>
            </div>

            <div className="rd-deal-box">
              <span className="rd-box-label">Deal Amount</span>
              <span className="rd-box-value">₹12,20,000</span>
            </div>

            <div className="rd-deal-box">
              <span className="rd-box-label">Tred+ Commission</span>
              <span className="rd-box-value">₹12,20,000</span>
            </div>

            <div className="rd-deal-box">
              <span className="rd-box-label">Deal Days</span>
              <span className="rd-box-value">45</span>
            </div>

            <div className="rd-deal-box">
              <span className="rd-box-label">Repaid Days</span>
              <span className="rd-box-value">15</span>
            </div>

            <div className="rd-deal-box">
              <span className="rd-box-label">Referred Yield</span>
              <span className="rd-box-value">1.05%</span>
            </div>

            <div className="rd-deal-box">
              <span className="rd-box-label">Exp. Repayment On</span>
              <span className="rd-box-value">02/06/2025</span>
            </div>

            <div className="rd-deal-box">
              <span className="rd-box-label">Repaid Requested On</span>
              <span className="rd-box-value">02/06/2025</span>
            </div>

            <div className="rd-deal-box">
              <span className="rd-box-label">Invoice Raised By</span>
              <span className="rd-box-value">Tata Chemicals</span>
            </div>

          </div>
        </div>

                <div className="rd-card">
          <h3 className="rd-card-title">Investor Information</h3>

          <div className="rd-vendor-info">

            <p>
              <span className="rd-vendor-label">Email ID</span>
              <span className="rd-vendor-sep"> - </span>
              <span className="rd-vendor-value">
                ankit.tredplus@gmail.com
              </span>
            </p> 

            <p>
              <span className="rd-vendor-label">Contact number</span>
              <span className="rd-vendor-sep"> - </span>
              <span className="rd-vendor-value">
                +918484848484
              </span>
            </p>

          </div>
        </div>

        <div className="rd-card">
          <h3 className="rd-card-title">
            Vendor’s Wallet & Settlement Summary
          </h3>

          <div className="rd-wallet-grid">

            <div className="rd-wallet-box">
              <span className="rd-wallet-label">Available Funds</span>
              <span className="rd-wallet-value">₹12,20,000</span>
            </div>

            <div className="rd-wallet-box">
              <span className="rd-wallet-label">Funds In Transit</span>
              <span className="rd-wallet-value">₹12,20,000</span>
            </div>

          </div>
        </div>

      </div>
    <WithdrawalModal
      open={withdrawOpen}
      onClose={() => setWithdrawOpen(false)}
      type="cancel"
    />
     
     {/* ================= TABLE ================= */}
      <div className="rd-table-section">
        {/* ===== REFERRAL WRAPPER ===== */}
        <div className="rd-accordion">
          <div
            className="rd-accordion-header"
            onClick={() => setShowReferrals((p) => !p)}
          >
            <span>Referral</span>
            <img
              src={ArrowDown}
              alt="arrow"
              className={`rd-accordion-icon ${
                showReferrals ? "open" : ""
              }`}
            />
          </div>
          
          {showReferrals  && (
            <div className="rd-table-card">
              <div className="rd-table-wrapper">
                <table className="rd-table">
                        
                  <thead>
                    <tr className="th-row">                             
                        
                      <th>
                        <div className="th-content">
                          <span>Referrer Name</span>
                        </div>
                      </th>
                        
                      <th>
                        <div className="th-content">
                          <span>Referrer Code</span>
                        </div>
                      </th>
                        
                      <th>
                        <div className="th-content">
                          <span>Referral Commission</span>
                        </div>
                      </th>
                        
                      <th>
                        <div className="th-content">
                          <span>Referee Code</span>
                        </div>
                      </th>                              
                        
                    </tr>
                  </thead>
                         
                  <tbody>
                    {referralData.map((item, index) => (
                      <tr key={item.id}>
                                                                      
                        <td>{item.name}</td>
                    
                        <td>{item.referrerCode}</td>
                    
                        <td>₹{item.commission.toLocaleString()}</td>
                    
                        <td>{item.refereeCode}</td>
                    
                      </tr>
                    ))}
                  </tbody>
                
                </table>
              </div>
            </div>
          )}
        </div>
  
      </div>
    </div>
  );
};

export default EarlyRepaymentDetail;
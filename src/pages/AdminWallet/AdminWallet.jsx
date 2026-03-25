import "../Investor/InvestorDetails.css";
import "./AdminWallet.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import WithdrawalModal from "../../components/WithdrawalModal/WithdrawalModal";
import ThreeDot from "../../assets/images/threedot.png";
const AdminWallet = () => {
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [showPersonal, setShowPersonal] = useState(true);
  const [showNetwork, setShowNetwork] = useState(true);

  return (
    <div className="investor-details-page admin-wallet-page">
<div className="wallet-summary-row">

  {/* LEFT SIDE */}
  <div className="master-summary">
    <div className="summary-box">
      <p className="summary-title">Wallet Balance</p>
      <h2>₹12,84,000</h2>
    </div>

    <div className="summary-box">
      <p className="summary-title">In-Transit</p>
      <h2>₹1,20,000</h2>
    </div>

    <div className="summary-box">
      <p className="summary-title">Pending Approvals</p>
      <h2>24</h2>
    </div>
  </div>

  {/* RIGHT SIDE */}
  <div className="profile-actions">
    <button className="btn-primary">Add Bank Account</button>
    <button
      className="btn-success"
      onClick={() => setOpen(true)}
    >
      Withdraw
    </button>

    <WithdrawalModal
      isOpen={open}
      onClose={() => setOpen(false)}
    />
    <button className="btn-primary">Deposit</button>
  </div>

</div>

      {/* Personal Section */}

      {showPersonal && (
        <div className="details-wrapper open">
          <div className="details-grid">

<div className="info-card">

  {/* OUTER TITLE */}
  <div className="card-header">
  <h3 className="card-title">Admin Bank Accounts Details</h3>
  <img
    src={ThreeDot}
    alt="menu"
    className="three-dot-icon"
  />
</div>

  {/* INNER WRAPPER */}
  <div className="bank-accounts-wrapper">

    <div className="info-card">
      <h3 className="card-title">Primary Account Details</h3>
      <p><span className="label">Account Holder Name</span>  Jeet Shah</p>
      <p><span className="label">Bank Type</span>  Bank of India</p>
      <p><span className="label">Bank Name</span>  Bank of India</p>
      <p><span className="label">Account Number</span>  123456789102345</p>
      <p><span className="label">IFSC Code</span>  RATN0000100</p>
    </div>

    <div className="info-card">
      <h3 className="card-title">Secondary Account Details</h3>
      <p><span className="label">Account Holder Name</span>  Jeet Shah</p>
      <p><span className="label">Bank Type</span>  Bank of India</p>
      <p><span className="label">Bank Name</span>  Bank of India</p>
      <p><span className="label">Account Number</span>  123456789102345</p>
      <p><span className="label">IFSC Code</span>  RATN0000100</p>
    </div>

  </div>
</div>

            <div className="info-card">
              <h3 className="card-title">Escrow Account Details</h3>
              <p><span className="label">Account Holder name</span> Hitran Industries India Pvt Ltd</p>
              <p><span className="label">Bank Name</span>09ABCDO2556D1ZZ</p>
              <p><span className="label">Bank Account Number</span> +918484848484</p>
              <p><span className="label">IFSC Code</span> +918484848484</p>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default AdminWallet;
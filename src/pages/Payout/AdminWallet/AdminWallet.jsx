import "../../Investor/Shared/InvestorDetails/InvestorDetails.css";
import "./AdminWallet.css";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import WithdrawalModal from "@components/common/WithdrawalModal/WithdrawalModal";
import ThreeDot from "@assets/images/threedot.png";
import RedirectIcon from "@assets/images/redirect.png";

const AdminWallet = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [modalType, setModalType] = useState("withdraw");
  const [showSecondaryModal, setShowSecondaryModal] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [secondaryData, setSecondaryData] = useState({
    name: "",
    bankName: "",
    accountNumber: "",
    branchName: "",
    ifsc: ""
  });

  const [secondaryError, setSecondaryError] = useState({
    name: "",
    bankName: "",
    accountNumber: "",
    branchName: "",
    ifsc: ""
  });

  const handleSecondaryChange = (field, value) => {
    setSecondaryData((prev) => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSecondarySave = () => {
    const errors = {
      name: secondaryData.name.trim() ? "" : "This field is required",
      bankName: secondaryData.bankName.trim() ? "" : "This field is required",
      accountNumber: secondaryData.accountNumber.trim() ? "" : "This field is required",
      branchName: secondaryData.branchName.trim() ? "" : "This field is required",
      ifsc: secondaryData.ifsc.trim() ? "" : "This field is required",
    };

    setSecondaryError(errors);

    const hasError = Object.values(errors).some((e) => e !== "");
    if (hasError) return;

    console.log("Saved Data:", secondaryData);
    setShowSecondaryModal(false);
  };

  useEffect(() => {
    const handleClickOutside = () => setShowMenu(false);
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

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
            <img
              src={RedirectIcon}
              alt="redirect"
              className="redirect-icon"
              onClick={() => navigate("/payout/earlyrepayment")}
            />
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="profile-actions admin-profile-action">
          <button
            className="btn-primary"
            onClick={() => {
              setIsEditMode(false);
              setShowSecondaryModal(true);
            }}
          >
            Add Bank Account
          </button>
          <button
            className="btn-success"
            onClick={() => {
              setModalType("withdraw");
              setOpen(true);
            }}
          >
            Withdraw
          </button>
          <button
            className="btn-primary"
            onClick={() => {
              setModalType("deposit");
              setOpen(true);
            }}
          >
            Deposit
          </button>
          <WithdrawalModal
            isOpen={open}
            onClose={() => setOpen(false)}
            type={modalType}
          />
        </div>

      </div>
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
                onClick={(e) => {
                  e.stopPropagation();
                  setShowMenu((prev) => !prev);
                }}
              />
              {showMenu && (
                <div className="three-dot-dropdown admin-dropdown">
                  <div
                    className="dropdown-item admin-item"
                    onClick={() => {
                      setIsEditMode(true);
                      setShowSecondaryModal(true);
                      setShowMenu(false);
                    }}
                  >
                    Edit Account
                  </div>
                </div>
              )}
            </div>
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
            <p><span className="label">Branch </span>RBL</p>
            <p><span className="label">Bank Account Number</span> +918484848484</p>
            <p><span className="label">IFSC Code</span> +918484848484</p>
          </div>

        </div>
      </div>
      {showSecondaryModal && (
        <div
          className="modal-overlay"
          onClick={() => setShowSecondaryModal(false)}
        >
          <div
            className="modal-box"
            onClick={(e) => e.stopPropagation()}
          >

            <h3>{isEditMode ? "Edit Bank Account" : "Add Bank Account"}</h3>

            {/* A/C Holder Name */}
            <div className="modal-input-wrapper">
              <input
                className="modal-input"
                type="text"
                placeholder="Enter A/C Holder Name Here"
                value={secondaryData.name}
                onChange={(e) => handleSecondaryChange("name", e.target.value)}
              />
            </div>
            {secondaryError.name && <p className="error-text">{secondaryError.name}</p>}


            {/* Bank Name */}
            <div className="modal-input-wrapper">
              <input
                className="modal-input"
                type="text"
                placeholder="Enter Bank Name Here"
                value={secondaryData.bankName}
                onChange={(e) => handleSecondaryChange("bankName", e.target.value)}
              />
            </div>
            {secondaryError.bankName && <p className="error-text">{secondaryError.bankName}</p>}


            {/* Account Number */}
            <div className="modal-input-wrapper">
              <input
                className="modal-input"
                type="text"
                placeholder="Enter Account Number Here"
                value={secondaryData.accountNumber}
                onChange={(e) => handleSecondaryChange("accountNumber", e.target.value)}
              />
            </div>
            {secondaryError.accountNumber && <p className="error-text">{secondaryError.accountNumber}</p>}


            {/* Branch Name */}
            <div className="modal-input-wrapper">
              <input
                className="modal-input"
                type="text"
                placeholder="Enter Branch Name Here"
                value={secondaryData.branchName}
                onChange={(e) => handleSecondaryChange("branchName", e.target.value)}
              />
            </div>
            {secondaryError.branchName && <p className="error-text">{secondaryError.branchName}</p>}


            {/* IFSC Code */}
            <div className="modal-input-wrapper">
              <input
                className="modal-input"
                type="text"
                placeholder="Enter IFSC Code Here"
                value={secondaryData.ifsc}
                onChange={(e) => handleSecondaryChange("ifsc", e.target.value)}
              />
            </div>
            {secondaryError.ifsc && <p className="error-text">{secondaryError.ifsc}</p>}
            {/* Actions */}
            <div className="modal-actions">
              <button className="btn-save" onClick={handleSecondarySave}>
                {isEditMode ? "Save Details" : "Add Bank Now"}
              </button>

              <div
                className="modal-cancel"
                onClick={() => setShowSecondaryModal(false)}
              >
                Cancel
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default AdminWallet;
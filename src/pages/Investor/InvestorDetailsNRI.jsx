import "./InvestorDetails.css";
import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import EmailIcon from "../../assets/images/emailblack.png"; 
import CallCallingIcon from "../../assets/images/callcalling.png"; 
import EditIcon from "../../assets/images/edit.png";
import VerifiedIcon from "../../assets/images/verified.png";
import WithdrawalModal from "../../components/common/WithdrawalModal/WithdrawalModal";

const InvestorDetailsNRI = () => {
const [open, setOpen] = useState(false);
const navigate = useNavigate();
const [showReferralModal, setShowReferralModal] = useState(false);
const [selectedPerson, setSelectedPerson] = useState(null);
const [search, setSearch] = useState("");
const recipients = [
  "Solanki Nimesh Rajindrabhai",
  "Bhanderi Himalay Ghanshyambhai",
  "Khatrani Nirmalaben Hasmukhbhai",
  "Patel Dhruv Kumarbhai",
  "Shah Krunal Mahendrabhai",
  "Desai Rakesh Haribhai",
  "Joshi Mehul Chandrakantbhai",
  "Trivedi Jayesh Manubhai",
  "Modi Piyush Vinodbhai",
  "Mehta Darshan Pravinbhai",
  "Parikh Hitesh Arvindbhai",
  "Bhatt Chirag Maheshbhai",
  "Gandhi Tushar Ramanbhai",
  "Kapadia Jignesh Vallabhbhai",
  "Vora Hiren Natvarbhai",
  "Raval Amitkumar Jagdishbhai",
  "Chauhan Bharatbhai Devjibhai",
  "Pandya Mitul Rajeshbhai",
  "Soni Kalpesh Harshadbhai",
  "Kothari Nikhil Manubhai",
  "Amin Pareshbhai Dahyabhai",
  "Prajapati Vishal Govindbhai",
  "Savaliya Hardik Kanjibhai",
  "Makwana Vipul Bhikhubhai",
  "Solanki Ankit Nimeshbhai",
];
const filteredRecipients = recipients.filter((name) =>
  name.toLowerCase().includes(search.toLowerCase())
);
const location = useLocation();
const mode = location.state?.mode || "view";
/* ---------------- EMAIL ---------------- */
const [showEmailAddModal, setShowEmailAddModal] = useState(false);
const [email, setEmail] = useState("");
const [emailError, setEmailError] = useState("");

const validateEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

/* ---------------- PHONE ---------------- */
const [showPhoneAddModal, setShowPhoneAddModal] = useState(false);
const [phone, setPhone] = useState("");
const [phoneError, setPhoneError] = useState("");

const validatePhone = (phone) =>
  /^[0-9]{10}$/.test(phone);

/* ---------------- OTP ---------------- */
const [showOtpModal, setShowOtpModal] = useState(false);
const [otpType, setOtpType] = useState(null);
const [otp, setOtp] = useState(["", "", "", ""]);
const [otpError, setOtpError] = useState("");

const handleNext = () => {
  if (!email) return setEmailError("This field is Required");
  if (!validateEmail(email)) return setEmailError("Enter valid email");

  setShowEmailAddModal(false);
  setOtpType("email");
  setTimeout(() => setShowOtpModal(true), 150);
};

const handlePhoneNext = () => {
  if (!phone) return setPhoneError("This field is Required");
  if (!validatePhone(phone)) return setPhoneError("Enter valid number");

  setShowPhoneAddModal(false);
  setOtpType("phone");
  setTimeout(() => setShowOtpModal(true), 150);
};

const handleOtpPaste = (e) => {
  const paste = e.clipboardData.getData("text");
  if (!/^\d{4}$/.test(paste)) return;
  setOtp(paste.split(""));
};

const handleOtpChange = (value, index) => {
  if (!/^[0-9]?$/.test(value)) return;

  const newOtp = [...otp];
  newOtp[index] = value;
  setOtp(newOtp);

  if (value && index < 3) {
    document.getElementById(`otp-${index + 1}`)?.focus();
  }
};

const handleOtpSubmit = () => {
  const finalOtp = otp.join("");

  if (!/^\d{4}$/.test(finalOtp)) {
    setOtpError("OTP must be 4 digits");
    return;
  }

  if (finalOtp !== "1234") {
    setOtpError("Invalid OTP");
    return;
  }

  setShowOtpModal(false);
};

/* ---------------- SECONDARY ---------------- */
const [showSecondaryModal, setShowSecondaryModal] = useState(false);

const [secondaryData, setSecondaryData] = useState({
  name: "",
  bankType: "",
  bankName: "",
  accountNumber: "",
  ifsc: "",
});

const [secondaryError, setSecondaryError] = useState({});

const handleSecondaryChange = (field, value) => {
  setSecondaryData((prev) => ({
    ...prev,
    [field]: value,
  }));

  setSecondaryError((prev) => ({
    ...prev,
    [field]: "",
  }));
};

const handleSecondarySave = () => {
  let errors = {};
  Object.keys(secondaryData).forEach((key) => {
    if (!secondaryData[key]) {
      errors[key] = "This field is required";
    }
  });

  setSecondaryError(errors);

  if (Object.keys(errors).length > 0) return;

  setShowSecondaryModal(false);
};
const anchorRef = useRef(null);
const popoverRef = useRef(null);
const [position, setPosition] = useState({
  top: 0,
  left: 0,
});
useEffect(() => {
  const updatePosition = () => {
    if (anchorRef?.current) {
      const rect = anchorRef.current.getBoundingClientRect();

      const modalWidth = 420;

      let left =
        rect.left + rect.width / 2 - modalWidth / 2 - 60;

      if (left + modalWidth > window.innerWidth) {
        left = window.innerWidth - modalWidth - 8;
      }

      left = Math.max(8, left);

      let top = rect.bottom + 20;

      if (top + 320 > window.innerHeight) {
        top = rect.top - 320;
      }

      setPosition({ top, left });
    }
  };

  if (showReferralModal) {
    updatePosition();
  }

  window.addEventListener("resize", updatePosition);
  return () => window.removeEventListener("resize", updatePosition);
}, [showReferralModal]);

useEffect(() => {
  const handleClickOutside = (event) => {
    if (
      popoverRef.current &&
      !popoverRef.current.contains(event.target) &&
      anchorRef.current &&
      !anchorRef.current.contains(event.target)
    ) {
      setShowReferralModal(false);
    }
  };

  document.addEventListener("mousedown", handleClickOutside);
  return () =>
    document.removeEventListener("mousedown", handleClickOutside);
}, []);
useEffect(() => {
  setOpen(false);
}, [location.pathname]);

  return (
    <div className="investor-details-page">

      {/* Profile Card */}
      <div className="profile-card nri-profile-card">
        <div className="profile-left">
          <img src="https://i.pravatar.cc/80" className="profile-img" />

          <div>
            <h2 className="profile-name">Solanki Nimesh Rajindrabhai</h2>
            <p className="user-type">NRI</p>

            <p><span className="label">Referral by</span>  Ananya Venkateshwari Iyer</p>
            <p><span className="label">Occupation</span>  Self-Employed</p>
            <p><span className="label">SLA</span>  Yes</p>
            <p><span className="label">KYC</span>  Yes</p>
            <p><span className="label">Product Invested In</span>  New to Investing, Cryptocurrency, Alt. Investments</p>
          </div>
        </div>

        <div className="profile-actions">
          <button 
          className="btn-secondary"
          onClick={() => navigate("/investor/details/deals")}
          >
            List of Deals
          </button>
          <button
            className="btn-secondary"
            onClick={() => navigate("/investor/referral-listing")}
          >
            Referral Listing
          </button>
          <button
            className="btn-secondary"
            onClick={() => navigate("/investor/submission")}
          >
            View Submission
          </button>
          <button
            ref={anchorRef}
            className="btn-primary"
            onClick={() => setShowReferralModal((prev) => !prev)}
          >
            Add Referral
          </button>
          <button
            className="btn-success"
            onClick={() => setOpen((prev) => !prev)} 
          >
            Withdrawal
          </button>           
          <WithdrawalModal
            isOpen={open}
            onClose={() => setOpen(false)}
          />
        </div>
      </div>

      <div className="details-grid">

        {/* More Details */}
        <div className="info-card">
          <h3 className="card-title">More Details about Investor</h3>

          <p><span className="label">Occupation</span>  Self-Employed</p>
          <p><span className="label">Annual Income</span>  0 to 20 Lakh</p>
          <p><span className="label">Joining date</span>  12/09/2025</p>

          <div className="info-row">
            <p><span className="label">Mail ID</span>  solankinimesh2711@gmail.com</p>
            {mode === "edit" ? (
              <button className="add-btn" onClick={() => setShowEmailAddModal(true)}>
                Add
              </button>
            ) : (
              <img src={VerifiedIcon} className="verified-icon" />
            )}
          </div>

          <div className="info-row">
            <p><span className="label">Contact no.</span>  1234567890</p>
            {mode === "edit" ? (
              <button className="add-btn" onClick={() => setShowPhoneAddModal(true)}>
                Add
              </button>
            ) : (
              <img src={VerifiedIcon} className="verified-icon" />
            )}
          </div>

          <p><span className="label">Passport no.</span>  PA0940443</p>
          <p><span className="label">Pan no.</span>  AAACH2702H</p>
          <p><span className="label">Refer Code</span>  SOL9155</p>
        </div>

        {/* Primary Account */}
        <div className="info-card">
          <h3 className="card-title">Primary Account Details</h3>
          <p><span className="label">Account Holder Name</span>  Jeet Shah</p>
          <p><span className="label">Bank Type</span>  Bank of India</p>
          <p><span className="label">Bank Name</span>  Bank of India</p>
          <p><span className="label">Account Number</span>  123456789102345</p>
          <p><span className="label">IFSC Code</span>  RATN0000100</p>
        </div>

        {/* Secondary Account */}
        <div className="info-card">
          <div className="card-header">
            <h3 className="card-title">Secondary Account Details</h3>

            {mode === "edit" && (
              <img
                src={EditIcon}
                alt="edit"
                className="small-edit-icon"
                onClick={() => setShowSecondaryModal(true)}
              />
            )}
          </div>
          
          <p><span className="label">Account Holder Name</span>  Jeet Shah</p>
          <p><span className="label">Bank Type</span>  Bank of India</p>
          <p><span className="label">Bank Name</span>  Bank of India</p>
          <p><span className="label">Account Number</span>  123456789102345</p>
          <p><span className="label">IFSC Code</span>  RATN0000100</p>
        </div>
        {/* Escrow */}
        <div className="info-card">
          <h3 className="card-title">Escrow Bank Details</h3>
          <p><span className="label">Account Holder Name</span>  Solanki Nimesh Rajindrabhai</p>
          <p><span className="label">Bank Name</span>  RBL</p>
          <p><span className="label">Branch</span>  DLF Capitol-new Delhi</p>
          <p><span className="label">Bank Account Number</span>  00013793192830</p>
          <p><span className="label">IFSC Code</span>  RATN0000100</p>
        </div>

        {/* Financial */}
        <div className="info-card">
          <h3 className="card-title">Financial Summary</h3>
          <p><span className="label">Earned Profit</span>  ₹11,20,000</p>
          <p><span className="label">Upcoming Earned Profit</span>  ₹11,20,000</p>
          <p><span className="label">Wallet Balance</span>  ₹2,45,000</p>
          <p><span className="label">Early Repayment count</span>  05</p>
          <p><span className="label">Live Investment</span>  ₹11,20,000</p>
          <p><span className="label">Total Investment</span>  ₹11,20,000</p>
        </div>

        {/* Referral */}
        <div className="info-card">
          <h3 className="card-title">Referral Details</h3>
          <p><span className="label">Earned Referral Commission</span>  ₹11,20,000</p>
          <p><span className="label">Upcoming Referral Commission</span>  ₹11,20,000</p>
        </div>

      </div>
{showReferralModal && (
<div
  className="referral-overlay"
  style={{
    position: "fixed",
    inset: 0,
  }}
>
    <div
  ref={popoverRef}
  className="referral-modal"
  style={{
    position: "fixed",
    top: position.top,
    left: position.left,
    width: "420px",
    zIndex: 1000,
  }}
>

      <h3>Add Referral</h3>
      <p className="modal-subtitle">Select Recipient</p>
      <input
  className="recipient-search"
  placeholder="Search Recipient Name"
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>
<div className="recipient-list">
  {filteredRecipients.map((name) => (
    <div
      key={name}
      className={`recipient-item ${
        selectedPerson === name ? "selected" : ""
      }`}
      onClick={() => setSelectedPerson(name)}
    >
      {name}
      <span
  className={`radio ${
    selectedPerson === name ? "radio-filled" : ""
  }`}
/>

    </div>
  ))}
</div>

      <div className="modal-actions">
<button
  className="add-person-btn"
  onClick={() => setShowReferralModal(false)}
  disabled={!selectedPerson}
>
  Add Your Person
</button>
        <button
          className="modal-cancel"
          onClick={() => setShowReferralModal(false)}
        >
          Cancel
        </button>
      </div>

    </div>
  </div>
)}
{showEmailAddModal && (
  <div className="modal-overlay">
    <div className="modal-box">

      <h3>Add Email ID</h3>

      <div className="modal-input-wrapper">
        <img src={EmailIcon} alt="Email" />
        <input
        className="modal-input"
  type="text"
  value={email}
  onChange={(e) => {
    setEmail(e.target.value);
    setEmailError("");
  }}
  placeholder="Enter email"
/>
      </div>
{emailError && <p className="error-text">{emailError}</p>}
      <button
        className="btn-primary"
        onClick={handleNext}
      >
        Next
      </button>

      <div
        className="modal-cancel"
        onClick={() => setShowEmailAddModal(false)}
      >
        Cancel
      </div>

    </div>
  </div>
)}
{showOtpModal && (
  <div className="modal-overlay">
    <div className="modal-container otp-modal">

      <h2 className="modal-title">
  {otpType === "phone" ? " OTP Verification" : "Email OTP Verification"}
</h2>
      <p className="modal-subtitle">
        The OTP has been sent to this person’s device
      </p>

      <div className="otp-inputs" onPaste={handleOtpPaste}>
  {otp.map((digit, index) => (
    <input
  id={`otp-${index}`}
  type="text"
  inputMode="numeric"     // 🔥 mobile numeric keyboard
  pattern="[0-9]*"
  maxLength="1"
  value={digit}
  onChange={(e) => handleOtpChange(e.target.value, index)}
  onKeyDown={(e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`).focus();
    }
  }}
/>
  ))}
</div>

    <button className="otp-submit-btn" onClick={handleOtpSubmit}>
  Submit
</button>
{otpError && <p className="otp-error-text">{otpError}</p>}
      <p className="otp-timer">00:59</p>

      <p className="otp-resend">
        Didn’t get OTP? <span>Resend</span>
      </p>
    </div>

  </div>
  
)}
{showPhoneAddModal && (
  <div className="modal-overlay">
    <div className="modal-box">

      <h3>Add Contact Number</h3>

      <div className="modal-input-wrapper">
        <img src={CallCallingIcon} alt="Phone" />
        <input
        className="modal-input"
          type="text"
          value={phone}
          onChange={(e) => {
            const value = e.target.value;

            // 🔥 only numbers
            if (!/^\d*$/.test(value)) return;

            setPhone(value);
            setPhoneError("");
          }}
          placeholder="Enter Your Number"
          maxLength={10}
        />
      </div>

      {phoneError && <p className="error-text">{phoneError}</p>}

      <button className="btn-primary" onClick={handlePhoneNext}>
        Next
      </button>

      <div
        className="modal-cancel"
        onClick={() => setShowPhoneAddModal(false)}
      >
        Cancel
      </div>

    </div>
  </div>
)}
{showSecondaryModal && (
  <div className="modal-overlay">
    <div className="modal-box">

      <h3>Secondary Account Details</h3>

      {/* Account Holder Name */}
      <div className="modal-input-wrapper">
        <input
          className="modal-input"
          type="text"
          placeholder="Enter Account Holder Name Here"
          value={secondaryData.name}
          onChange={(e) => handleSecondaryChange("name", e.target.value)}
        />
      </div>
      {secondaryError.name && <p className="error-text">{secondaryError.name}</p>}

      {/* Bank Type */}
      <div className="modal-input-wrapper">
        <input
        className="modal-input"
          type="text"
          placeholder="Enter Bank Type Here"
          value={secondaryData.bankType}
          onChange={(e) => handleSecondaryChange("bankType", e.target.value)}
        />
      </div>
      {secondaryError.bankType && <p className="error-text">{secondaryError.bankType}</p>}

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

      {/* IFSC */}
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
      <button className="btn-primary" onClick={handleSecondarySave}>
        Save
      </button>

      <div
        className="modal-cancel"
        onClick={() => setShowSecondaryModal(false)}
      >
        Cancel
      </div>

    </div>
  </div>
)}

    </div>
  );
};

export default InvestorDetailsNRI;

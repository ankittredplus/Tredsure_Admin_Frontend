import "./InvestorDetails.css";
import { useNavigate, useLocation } from "react-router-dom";
import { useRef, useEffect, useState } from "react";
import VerifiedIcon from "@assets/images/verified.png";
import EditIcon from "@assets/images/edit.png";
import EmailIcon from "@assets/images/emailblack.png";
import CallCallingIcon from "@assets/images/callcalling.png";
import InvestorIcon from "@assets/images/InvestorIcon.png";
import WithdrawalModal from "@components/common/WithdrawalModal/WithdrawalModal";

const InvestorDetailsIndividual = () => {
  const anchorRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const path = location.pathname;
  const type = path.includes("referrals")
    ? "referral"
    : path.includes("master")
      ? "master"
      : "standard";
  const { mode, investor } = location.state || {};
  const investorData = location.state?.investor;
  const isMaster = type === "master";
  const isReferral = type === "referral";
  const isEdit = mode === "edit";
  const isView = mode === "view";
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
  const masterInvestors = [
    "Swathi Devi Kanithai",
    "Rahul Sharma",
    "Priya Patel",
    "Amit Verma",
    "Neha Singh",
    "Arjun Reddy",
    "Kavita Nair",
    "Vikram Desai",
    "Anjali Gupta",
    "Rohit Agarwal",
    "Sneha Iyer",
    "Karan Malhotra",
    "Pooja Shah",
    "Manish Jain",
    "Deepak Kulkarni"
  ];
  const filteredList = (isMaster ? masterInvestors : recipients).filter((name) =>
    name.toLowerCase().includes(search.toLowerCase())
  );
  const [otpType, setOtpType] = useState(null);
  const [showEmailAddModal, setShowEmailAddModal] = useState(false);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };
  const handleNext = () => {
    if (!email) {
      setEmailError("This field is Required");
      return;
    }

    if (!validateEmail(email)) {
      setEmailError("Enter a valid email address");
      return;
    }

    setShowEmailAddModal(false);
    setOtpType("email");
    setTimeout(() => {
      setShowOtpModal(true);
    }, 150);
  };
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [otpError, setOtpError] = useState("");
  const handleOtpPaste = (e) => {
    const paste = e.clipboardData.getData("text");

    if (!/^\d{4}$/.test(paste)) return;

    const newOtp = paste.split("");
    setOtp(newOtp);
  };
  const handleOtpChange = (value, index) => {
    // allow ONLY single digit (0–9)
    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setOtpError("");

    // move forward
    if (value && index < 3) {
      document.getElementById(`otp-${index + 1}`).focus();
    }
  };
  const handleOtpSubmit = () => {
    const finalOtp = otp.join("");

    // must be exactly 4 digits
    if (!/^\d{4}$/.test(finalOtp)) {
      setOtpError("OTP must be 4 digits");
      return;
    }

    // dummy check (replace with API)
    if (finalOtp !== "1234") {
      setOtpError("Invalid OTP");
      return;
    }

    // success
    setOtpError("");
    setShowOtpModal(false);
    if (otpType === "email") {
      setIsEmailVerified(true);
    } else {
      setIsPhoneVerified(true);
    }
  };
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [showPhoneAddModal, setShowPhoneAddModal] = useState(false);
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const validatePhone = (phone) => {
    return /^[0-9]{10}$/.test(phone); // exactly 10 digits
  };
  const handlePhoneNext = () => {
    if (!phone) {
      setPhoneError("This field is Required");
      return;
    }

    if (!validatePhone(phone)) {
      setPhoneError("Enter a valid 10-digit number");
      return;
    }

    setShowPhoneAddModal(false);
    setOtpType("phone");
    setTimeout(() => {
      setShowOtpModal(true); // same OTP modal reuse
    }, 150);
  };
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
  const validateSecondary = () => {
    let errors = {};

    Object.keys(secondaryData).forEach((key) => {
      if (!secondaryData[key]) {
        errors[key] = "This field is required";
      }
    });

    setSecondaryError(errors);

    return Object.keys(errors).length === 0;
  };
  const handleSecondarySave = () => {
    if (!validateSecondary()) return;

    console.log("Saved Data:", secondaryData);

    setShowSecondaryModal(false);
  };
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
        setPosition({
          top,
          left,
        });
      }
    };

    if (showReferralModal) updatePosition();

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
  const [open, setOpen] = useState(false);
  const [showPersonal, setShowPersonal] = useState(true);
  const [showNetwork, setShowNetwork] = useState(true);
  useEffect(() => {
    const openModal = (e) => {
      const rect = e.detail;

      const modalWidth = 320;

      const left = rect.left + rect.width / 2 - modalWidth / 2;

      setPosition({
        top: rect.bottom + 8, // below button
        left: left,
      });

      setShowReferralModal((prev) => !prev);
    };

    window.addEventListener("openMasterModal", openModal);

    return () => {
      window.removeEventListener("openMasterModal", openModal);
    };
  }, []);
  useEffect(() => {
    if (showReferralModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showReferralModal]);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  return (
    <div className="investor-details-page">

      {/* Profile Card */}
      <div className="profile-card">
        <div className="profile-left">
          <img
            src="https://i.pravatar.cc/80"
            className="profile-img"
            alt="profile"
          />
          <div>
            <h2 className="profile-name">
              {investorData?.name || "NITISH SINHA"}
            </h2>
            <p className="user-type">
              {isMaster
                ? "Master Investor"
                : isReferral
                  ? "Referral Investor"
                  : (investorData?.typeOfUser || "Individual")}
            </p>
            <p><span className="label">Referred by</span>  Ananya Venkateshwari Iyer</p>
            <p><span className="label">Occupation</span>  Self-Employed</p>
            <p><span className="label">SLA Signed</span>  Yes</p>
            <p><span className="label">KYC Status</span>  Yes</p>
            <p><span className="label">Product Invested In</span>  Invoice Discounting, Mutual Funds</p>
          </div>
        </div>
        <div className="profile-actions">
          {isMaster ? (
            <>
              <button className="btn-primary" onClick={() => navigate("/investor/details/deals", {
                state: { type: "master" }
              })} >
                List of Deals
              </button>

              <button className="btn-primary" onClick={() => navigate("/investor/listing", {
                state: { type: "master" }
              })}>
                Investor Listing
              </button>

              <button
                ref={anchorRef}
                className="btn-primary"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();

                  window.dispatchEvent(
                    new CustomEvent("openMasterModal", {
                      detail: rect,
                    })
                  );
                }}
              >
                Add Investor
              </button>

            </>

          ) : isReferral ? (
            <>
              <button
                className="btn-primary"
                onClick={() =>
                  navigate("/investor/referral/details/deals", {
                    state: { type: "referral" }
                  })
                }
              >
                List of Deals
              </button>

              <button
                className="btn-primary"
                onClick={() => navigate("/investor/referral/listing")}
              >
                Referral Listing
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

            </>

          ) : (

            <>
              <button
                className="btn-primary"
                onClick={() => navigate("/investor/details/deals", {
                  state: { type: "standard" }
                })}
              >
                List of Deals
              </button>

              <button
                className="btn-primary"
                onClick={() => navigate("/investor/referral-listing")}
              >
                Referral Listing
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
            </>
          )}

          <WithdrawalModal
            isOpen={open}
            onClose={() => setOpen(false)}
          />
        </div>
      </div>

      {/* Only for Master Investor ------ Some Extra Components*/}
      {isMaster && (
        <div className="master-summary">
          <div className="summary-box">
            <p className="summary-title">Total Investors Under Master</p>
            <h2>
              1,284 <span className="growth">+86 This Month</span>
            </h2>
          </div>

          <div className="summary-box">
            <p className="summary-title">Pending KYC</p>
            <h2>5</h2>
          </div>
        </div>
      )}

      {/* Personal Section (ONLY for Master) */}
      {isMaster ? (
        <>
          <div
            className="section-header"
            onClick={() => setShowPersonal((prev) => !prev)}
          >
            <span className="section-title" style ={{color: "white"}}>Personal Details</span>
            <span className="section-icon">
              {showPersonal ? "⌃" : "⌄"}
            </span>
          </div>

          {showPersonal && (
            <div
              className={`details-wrapper ${showPersonal ? "open" : "closed"}`}
            >
              <div className="details-grid">

                <div className="info-card">
                  <h3 className="card-title">More Details about Investor</h3>
                  <p><span className="label">Annual Income</span>  0 to 20 Lakh</p>
                  <p><span className="label">Joining date</span>  12/09/2025</p>
                  <div className="info-row">
                    <p><span className="label">Mail ID</span>  solankinimesh2711@gmail.com</p>
                    {isEdit ? (
                      <button className="add-btn" onClick={() => setShowEmailAddModal(true)} >Add</button>
                    ) : (
                      <img src={VerifiedIcon} className="verified-icon" alt="verified" />
                    )}
                  </div>
                  <div className="info-row">
                    <p><span className="label">Contact no.</span>  1234567890</p>
                    {isEdit ? (
                      <button
                        className="add-btn"
                        onClick={() => setShowPhoneAddModal(true)}
                      >
                        Add
                      </button>
                    ) : (
                      <img src={VerifiedIcon} className="verified-icon" alt="verified" />
                    )}
                  </div>
                  <p><span className="label">Pan no.</span>  AAACH2702H</p>
                  <p><span className="label">Aadhar Card no.</span>  AAACH2702H</p>
                  <p><span className="label">Referral Code</span>  NIT723Y</p>
                </div>
                <div className="info-card">
                  <h3 className="card-title">Primary Account Details</h3>
                  <p><span className="label">Account Holder Name</span>  Jeet Shah</p>
                  <p><span className="label">Bank Type</span>  Bank of India</p>
                  <p><span className="label">Bank Name</span>  Bank of India</p>
                  <p><span className="label">Account Number</span>  123456789102345</p>
                  <p><span className="label">IFSC Code</span>  RATN0000100</p>
                </div>
                <div className="info-card">
                  <div className="card-header">
                    <h3 className="card-title">Secondary Account Details</h3>

                    {isEdit && (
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
                <div className="info-card">
                  <h3 className="card-title">Escrow Bank Details</h3>
                  <p><span className="label">Account Holder Name</span>  Solanki Nimesh Rajindrabhai</p>
                  <p><span className="label">Bank Name</span>  RBL</p>
                  <p><span className="label">Branch</span>  DLF Capitol-new Delhi</p>
                  <p><span className="label">Bank Account Number</span>  00013793192830</p>
                  <p><span className="label">IFSC Code</span>  RATN0000100</p>
                </div>
                <div className="info-card">
                  <h3 className="card-title">Financial Summary</h3>
                  <p><span className="label">Earned Profit after TDS</span>  ₹11,20,000</p>
                  <p><span className="label">Upcoming Net Profit after TDS</span> ₹11,20,000</p>
                  <p><span className="label">Wallet Balance</span>  ₹2,45,000</p>
                  <p><span className="label">Early Repayment count</span>  05</p>
                  <p><span className="label">Active Deal’s</span>  05</p>
                  <p><span className="label">Active Investment</span>  ₹11,20,000</p>
                  <p><span className="label">Total Investment</span>  ₹11,20,000</p>
                </div>

              </div>
            </div>
          )}
          {/* Network Performance (ONLY for Master) */}
          {isMaster && (
            <>
              <div
                className="section-header"
                onClick={() => setShowNetwork((prev) => !prev)}
              >
                <span className="section-title" style={{ color: "white" }}>Network Performance</span>
                <span className={`section-icon ${showNetwork ? "rotate" : ""}`}>
                  ⌃
                </span>
              </div>

              <div className={`details-wrapper ${showNetwork ? "open" : "closed"}`}>
                <div className="network-grid">

                  <div className="network-card">
                    <h3>Investors Financial Summary</h3>
                    <p><span>Total TDS deducted</span> - ₹11,20,000.00</p>
                    <p><span>Early Repayment count</span> - 05</p>
                    <p><span>Active Deal’s</span> - 05</p>
                    <p><span>Active Investment</span> - ₹11,20,000.00</p>
                    <p><span>Total Investment</span> - ₹11,20,000.00</p>
                  </div>

                  <div className="network-card">
                    <h3>Commission Summary</h3>
                    <p><span>Earned Profit after TDS</span> - ₹11,20,000.00</p>
                    <p><span>Upcoming Net Profit after TDS</span> - ₹11,20,000.00</p>
                    <p><span>This Month Commission after TDS</span> - ₹11,20,000.00</p>
                  </div>

                </div>
              </div>
            </>
          )}
        </>

      ) : (
        <div className="details-grid">
          <div className="info-card">
            <h3 className="card-title">More Details about Investor</h3>
            <p><span className="label">Annual Income</span>  0 to 20 Lakh</p>
            <p><span className="label">Joining date</span>  12/09/2025</p>
            <div className="info-row">
              <p><span className="label">Mail ID</span>  solankinimesh2711@gmail.com</p>
              {isEdit ? (
                <button className="add-btn" onClick={() => setShowEmailAddModal(true)} >Add</button>
              ) : (
                <img src={VerifiedIcon} className="verified-icon" alt="verified" />
              )}
            </div>
            <div className="info-row">
              <p><span className="label">Contact no.</span>  1234567890</p>
              {isEdit ? (
                <button
                  className="add-btn"
                  onClick={() => setShowPhoneAddModal(true)}
                >
                  Add
                </button>
              ) : (
                <img src={VerifiedIcon} className="verified-icon" alt="verified" />
              )}
            </div>
            <p><span className="label">Pan no.</span>  AAACH2702H</p>
            <p><span className="label">Aadhar Card no.</span>  AAACH2702H</p>
            <p><span className="label">Referral Code</span>  NIT723Y</p>
          </div>
          <div className="info-card">
            <h3 className="card-title">Primary Account Details</h3>
            <p><span className="label">Account Holder Name</span>  Jeet Shah</p>
            <p><span className="label">Bank Type</span>  Bank of India</p>
            <p><span className="label">Bank Name</span>  Bank of India</p>
            <p><span className="label">Account Number</span>  123456789102345</p>
            <p><span className="label">IFSC Code</span>  RATN0000100</p>
          </div>
          <div className="info-card">
            <div className="card-header">
              <h3 className="card-title">Secondary Account Details</h3>

              {isEdit && (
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
          <div className="info-card">
            <h3 className="card-title">Escrow Bank Details</h3>
            <p><span className="label">Account Holder Name</span>  Solanki Nimesh Rajindrabhai</p>
            <p><span className="label">Bank Name</span>  RBL</p>
            <p><span className="label">Branch</span>  DLF Capitol-new Delhi</p>
            <p><span className="label">Bank Account Number</span>  00013793192830</p>
            <p><span className="label">IFSC Code</span>  RATN0000100</p>
          </div>
          <div className="info-card">
            <h3 className="card-title">Financial Summary</h3>
            <p><span className="label">Earned Profit after TDS</span>  ₹11,20,000</p>
            <p><span className="label">Upcoming Net Profit after TDS</span> ₹11,20,000</p>
            <p><span className="label">Wallet Balance</span>  ₹2,45,000</p>
            <p><span className="label">Early Repayment count</span>  05</p>
            <p><span className="label">Active Deal’s</span>  05</p>
            <p><span className="label">Active Investment</span>  ₹11,20,000</p>
            <p><span className="label">Total Investment</span>  ₹11,20,000</p>
          </div>
          <div className="info-card">
            <h3 className="card-title">Referral Details</h3>
            <p><span className="label">Earned Referral Commission</span>  ₹11,20,000</p>
            <p><span className="label">Upcoming Referral Commission</span>  ₹11,20,000</p>
          </div>
        </div>
      )}
      {showReferralModal && (
        <div
          ref={popoverRef}
          className="referral-modal"
          style={{
            position: "fixed",
            top: position.top,
            left: position.left,
            zIndex: 2000,
          }}
        >
          <h3>
            {isMaster ? "Add Investor in Master Investor" : "Add Referral"}
          </h3>
          <p className="modal-subtitle">
            {isMaster ? "Select Investor" : "Select Recipient"}
          </p>

          <input
            className="recipient-search"
            placeholder={
              isMaster ? "Search Investor Name" : "Search Recipient Name"
            }
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="recipient-list">
            {filteredList.map((name) => (
              <div
                key={name}
                className={`recipient-item ${selectedPerson === name ? "selected" : ""
                  }`}
                onClick={() => setSelectedPerson(name)}
              >
                {name}
                <span
                  className={`radio ${selectedPerson === name ? "radio-filled" : ""
                    }`}
                />
              </div>
            ))}
          </div>

          <div className="modal-actions">
            <button
              className="add-person-btn"
              onClick={() => {
                setShowReferralModal(false);
                setShowConfirmModal(true);
              }}
              disabled={!selectedPerson}
            >
              {isMaster ? "Add Investor" : "Add Your Person"}
            </button>

            <button
              className="modal-cancel"
              onClick={() => {
                setShowReferralModal(false);
                setSelectedPerson(null);
              }}
            >
              Cancel
            </button>
          </div>

        </div>
      )}
      {showConfirmModal && (
        <div
          className="referral-modal"
          style={{
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            zIndex: 3000,
          }}
        >
          <h2 style={{ textAlign: "center", marginBottom: "10px", fontWeight: "bold", fontSize: "24px" }}>
            Are you sure you want to add this investor to the Master Investor list?
          </h2>
          <div
            className="recipient-item selected"
            style={{ justifyContent: "flex-start", gap: "10px" }}
          >
            <img
              src={InvestorIcon}
              alt="investor"
              style={{ width: "16px", height: "16px" }}
            />
            {selectedPerson}
          </div>

          <div className="modal-actions">
            <button
              className="add-person-btn"
              onClick={() => {
                setShowConfirmModal(false);
                setSelectedPerson(null);
              }}
            >
              Confirm
            </button>

            <button
              className="modal-cancel"
              onClick={() => setShowConfirmModal(false)}
            >
              Cancel
            </button>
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
                placeholder="Enter email address here"
              />
            </div>
            {emailError && <p className="error-text" style={{ textAlign: "left"}}>{emailError}</p>}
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

            {phoneError && <p className="error-text" style={{ textAlign: "left"}}>{phoneError}</p>}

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
                  inputMode="numeric"     // mobile numeric keyboard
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
            {secondaryError.name && <p className="error-text" style={{ textAlign: "left"}}>{secondaryError.name}</p>}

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
            {secondaryError.bankType && <p className="error-text" style={{ textAlign: "left"}}>{secondaryError.bankType}</p>}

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
            {secondaryError.bankName && <p className="error-text" style={{ textAlign: "left"}}>{secondaryError.bankName}</p>}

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
            {secondaryError.accountNumber && <p className="error-text" style={{ textAlign: "left"}}>{secondaryError.accountNumber}</p>}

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
            {secondaryError.ifsc && <p className="error-text" style={{ textAlign: "left"}}>{secondaryError.ifsc}</p>}

            {/* Actions */}
            <div className="modal-actions modal-actions--vertical">
              <button className="btn-save" onClick={handleSecondarySave}>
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
        </div>
      )}
    </div>
  );
};

export default InvestorDetailsIndividual;

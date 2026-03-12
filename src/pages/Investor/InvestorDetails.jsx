import "./InvestorDetails.css";
import VerifiedIcon from "../../assets/images/verified.png";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const InvestorDetails = () => {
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
const [isEmailVerified, setIsEmailVerified] = useState(false);
const [isPhoneVerified, setIsPhoneVerified] = useState(false);

const [showEmailModal, setShowEmailModal] = useState(false);
const [showPhoneModal, setShowPhoneModal] = useState(false);
const [showOtpModal, setShowOtpModal] = useState(false);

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
            <h2 className="profile-name">NITISH SINHA</h2>
            <p className="user-type">Individual</p>

            <p><span className="label">Referred by</span> - Ananya Venkateshwari Iyer</p>
            <p><span className="label">Occupation</span> - Self-Employed</p>
            <p><span className="label">SLA Signed</span> - Yes</p>
            <p><span className="label">KYC Status</span> - Yes</p>
            <p><span className="label">Product Invested In</span> - Invoice Discounting, Mutual Funds</p>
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
  className="btn-primary"
  onClick={() => setShowReferralModal(true)}
>
  Add Referral
</button>
<button
  className="btn-success"
  onClick={() => navigate("/investor/withdrawal")}
>
  Withdrawal
</button>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="details-grid">

        <div className="info-card">
          <h3 className="card-title">More Details about Investor</h3>

          <p><span className="label">Annual Income</span> - 0 to 20 Lakh</p>
          <p><span className="label">Joining date</span> - 12/09/2025</p>

          <div className="info-row">
            <p><span className="label">Mail ID</span> - solankinimesh2711@gmail.com</p>
            <img src={VerifiedIcon} className="verified-icon" alt="verified" />
          </div>

          <div className="info-row">
            <p><span className="label">Contact no.</span> - 1234567890</p>
            <img src={VerifiedIcon} className="verified-icon" alt="verified" />
          </div>

          <p><span className="label">Pan no.</span> - AAACH2702H</p>
          <p><span className="label">Aadhar Card no.</span> - AAACH2702H</p>
          <p><span className="label">Referral Code</span> - NIT723Y</p>
        </div>

        <div className="info-card">
          <h3 className="card-title">Primary Account Details</h3>
          <p><span className="label">Account Holder Name</span> - Jeet Shah</p>
          <p><span className="label">Bank Type</span> - Bank of India</p>
          <p><span className="label">Bank Name</span> - Bank of India</p>
          <p><span className="label">Account Number</span> - 123456789102345</p>
          <p><span className="label">IFSC Code</span> - RATN0000100</p>
        </div>

        <div className="info-card">
          <h3 className="card-title">Secondary Account Details</h3>
          <p><span className="label">Account Holder Name</span> - Jeet Shah</p>
          <p><span className="label">Bank Type</span> - Bank of India</p>
          <p><span className="label">Bank Name</span> - Bank of India</p>
          <p><span className="label">Account Number</span> - 123456789102345</p>
          <p><span className="label">IFSC Code</span> - RATN0000100</p>
        </div>

        <div className="info-card">
          <h3 className="card-title">Escrow Bank Details</h3>
          <p><span className="label">Account Holder Name</span> - Solanki Nimesh Rajindrabhai</p>
          <p><span className="label">Bank Name</span> - RBL</p>
          <p><span className="label">Branch</span> - DLF Capitol-new Delhi</p>
          <p><span className="label">Bank Account Number</span> - 00013793192830</p>
          <p><span className="label">IFSC Code</span> - RATN0000100</p>
        </div>

        <div className="info-card">
          <h3 className="card-title">Financial Summary</h3>
          <p><span className="label">Earned Profit after TDS</span> - ₹11,20,000</p>
          <p><span className="label">Upcoming Net Profit after TDS</span> - ₹11,20,000</p>
          <p><span className="label">Wallet Balance</span> - ₹2,45,000</p>
          <p><span className="label">Early Repayment count</span> - 05</p>
          <p><span className="label">Active Deal’s</span> - 05</p>
          <p><span className="label">Active Investment</span> - ₹11,20,000</p>
          <p><span className="label">Total Investment</span> - ₹11,20,000</p>
        </div>

        <div className="info-card">
          <h3 className="card-title">Referral Details</h3>
          <p><span className="label">Earned Referral Commission</span> - ₹11,20,000</p>
          <p><span className="label">Upcoming Referral Commission</span> - ₹11,20,000</p>
        </div>

      </div>
      {showReferralModal && (
  <div className="referral-overlay">
    <div className="referral-modal">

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

    </div>
  );
};

export default InvestorDetails;

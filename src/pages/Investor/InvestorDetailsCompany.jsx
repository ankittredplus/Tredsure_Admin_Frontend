import "./InvestorDetails.css";
import VerifiedIcon from "../../assets/images/verified.png";
import { useNavigate } from "react-router-dom";

const InvestorDetailsCompany = () => {
    const navigate = useNavigate();
  return (
    <div className="investor-details-page">

      {/* Profile Card */}
      <div className="profile-card">
        <div className="profile-left">
          <img src="https://i.pravatar.cc/80" className="profile-img" />

          <div>
            <h2 className="profile-name">Dinjan Infotech,Pvt. Ltd.</h2>
            <p className="user-type">Company</p>

            <p><span className="label">Referral by</span> - Ananya Venkateshwari Iyer</p>
            <p><span className="label">Date of Formation</span> - 15/12/2022</p>
          </div>
        </div>

        <div className="profile-actions">
          <button className="btn-secondary">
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
            className="btn-success"
            onClick={() => navigate("/investor/withdrawal")}
          >
            Withdrawal
          </button>
        </div>
      </div>

      {/* GRID */}
      <div className="details-grid">

        {/* More Details about Investor */}
        <div className="info-card">
          <h3 className="card-title">More Details about Investor</h3>

          <p><span className="label">SLA</span> - Yes</p>
          <p><span className="label">Company KYC</span> - Yes</p>
          <p><span className="label">Authorized KYC</span> - Yes</p>

          <div className="info-row">
            <p><span className="label">Mail ID</span> - solankinimesh2711@gmail.com</p>
            <img src={VerifiedIcon} className="verified-icon" />
          </div>

          <p><span className="label">Joining date</span> - 12/09/2025</p>
          <p><span className="label">Occupation</span> - Private Limited Company (Ltd.)</p>
          <p><span className="label">Turnover Range</span> - ₹20 Lakhs - ₹90 Lakhs</p>
        </div>

        {/* Authorized Details */}
        <div className="info-card">
          <h3 className="card-title">Authorized Details</h3>

          <p><span className="label">Name</span> - William John Sharp</p>

          <div className="info-row">
            <p><span className="label">Contact no.</span> - 1234567890</p>
            <img src={VerifiedIcon} className="verified-icon" />
          </div>

          <p><span className="label">Pan Card</span> - AAACH2702H</p>
          <p><span className="label">Aadhar Card no.</span> - AAACH2702H</p>
        </div>

        {/* Legalize Document */}
        <div className="info-card">
          <h3 className="card-title">Legalize Document</h3>

          <p><span className="label">GSTIN no.</span> - 27AAAAAP0267H2ZN</p>
          <p><span className="label">CIN no.</span> - L01631KA2010PTC096843</p>
          <p><span className="label">Pan no.</span> - AAACH2702H</p>
          <p><span className="label">Udyam Aadhar No.</span> - UDYAM XX-00-000000</p>
          <p><span className="label">DIN Registration No.</span> - CBIC-YYYY MM ZCDR NNNN</p>
        </div>

        {/* Primary Account Details */}
        <div className="info-card">
          <h3 className="card-title">Primary Account Details</h3>

          <p><span className="label">Account Holder</span> - Hardik Radadiya</p>
          <p><span className="label">Bank Type</span> - Bank of India</p>
          <p><span className="label">Bank Name</span> - Bank of India</p>
          <p><span className="label">Account Number</span> - 123456789102345</p>
          <p><span className="label">IFSC Code</span> - RATN0000100</p>
        </div>

        {/* Escrow Bank Details */}
        <div className="info-card">
          <h3 className="card-title">Escrow Bank Details</h3>

          <p><span className="label">Account Holder</span> - Solanki Nimesh Rajindrabhai</p>
          <p><span className="label">Bank Name</span> - RBL</p>
          <p><span className="label">Branch</span> - DLF Capitol-new Delhi</p>
          <p><span className="label">Bank Account Number</span> - 00013793192830</p>
          <p><span className="label">IFSC Code</span> - RATN0000100</p>
        </div>

        {/* Financial Summary */}
        <div className="info-card">
          <h3 className="card-title">Financial Summary</h3>

          <p><span className="label">Earned Profit</span> - ₹11,20,000</p>
          <p><span className="label">Upcoming Earned Profit</span> - ₹11,20,000</p>
          <p><span className="label">Wallet Balance</span> - ₹11,20,000</p>
          <p><span className="label">Early Repayment count</span> - 05</p>
          <p><span className="label">Live Investment</span> - ₹11,20,000</p>
          <p><span className="label">Total Investment</span> - ₹11,20,000</p>
        </div>

      </div>
    </div>
  );
};

export default InvestorDetailsCompany;

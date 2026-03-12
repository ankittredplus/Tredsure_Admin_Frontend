import React from "react";
import { useState } from "react";
import FinancialYearModal from "../../components/Vendor/FinancialYearModal";
import { useParams } from "react-router-dom";
import "./VendorDetails.css";
import { useNavigate } from "react-router-dom";
import WithdrawalModal from "../../components/Vendor/WithdrawalModal";
const VendorDetails = () => {
    const navigate = useNavigate();
    const [openFinancialModal, setOpenFinancialModal] = useState(false);
    const [openWithdrawModal, setOpenWithdrawModal] = useState(false);
    const { vendorType, id } = useParams();
  return (
    <div className="vendor-details-page">
      {/* Header Card */}
      <div className="vendor-details-header">
        <div className="vendor-basic-info">
          <div className="vendor-logo">LOGO</div>
          <div>
            <h2>Dinjan Infotech Private Limited</h2>
            <p className="green">Business Category – Sole Proprietorship</p>
            <p>Founded Date – 18/06/2023</p>
            <p>Registered with Tredsure Date – 25/5/2025</p>
            <p className="green">Tredsure Score – 08/10</p>
          </div>
        </div>

        <div className="vendor-header-actions">
          <button
  onClick={() => navigate(`/vendor/${vendorType}/${id}/deals`)}
>
  List of Deals
</button>
<button
  onClick={() => setOpenFinancialModal(true)}
>
  Company Financial Details
</button>

{openFinancialModal && (
  <FinancialYearModal
  open={openFinancialModal}
  onClose={() => setOpenFinancialModal(false)}
  onSelectYear={(year) =>
    navigate(`/vendor/${vendorType}/${id}/financials/${year}`)
  }
/>
)}
<button
  className="vendor-btn primary"
  onClick={() => setOpenWithdrawModal(true)}
>
  Withdrawal
</button>
        </div>
      </div>

      {/* Content Grid */}
      <div className="vendor-details-grid">
<div className="vendor-card">
  <h3 className="vendor-card-title">More Details about Company</h3>

  <div className="vendor-info-list">
    <div>
      <span>Industry Type</span>
      <p>Information Technology (IT)</p>
    </div>

    <div>
      <span>City</span>
      <p>Ahmedabad</p>
    </div>

    <div>
      <span>State</span>
      <p>Gujarat</p>
    </div>

    <div>
      <span>Website</span>
      <p className="link">www.dinjaninfotech.com</p>
    </div>

    <div>
      <span>Pincode</span>
      <p>380052</p>
    </div>

    <div>
      <span>Address</span>
      <p>
        914, Maple Trade Ctr Rd, nr. Surdhara Circle,
        Memnagar, Ahmedabad, Gujarat 380052
      </p>
    </div>
  </div>
</div>
<div className="vendor-card">
  <h3 className="vendor-card-title">Author Person Details</h3>

  <div className="vendor-info-list">
    <div>
      <span>Name</span>
      <p>Hardik Radadiya</p>
    </div>

    <div>
      <span>Mail ID</span>
      <p>hardikradadiya45@gmail.com</p>
    </div>

    <div>
      <span>Contact No.</span>
      <p>1234567890</p>
    </div>

    <div>
      <span>Designation</span>
      <p>CEO</p>
    </div>

    <div>
      <span>Address</span>
      <p>
        914, Maple Trade Ctr Rd, nr. Surdhara Circle,
        Memnagar, Ahmedabad, Gujarat 380052
      </p>
    </div>
  </div>
</div>
<div className="vendor-card">
  <h3 className="vendor-card-title">Authorized Details</h3>

  <div className="vendor-info-list">
    <div>
      <span>Contact Person Name</span>
      <p>William John Sharp</p>
    </div>

    <div>
      <span>Mail ID</span>
      <p>shanghaielectricindia@gmail.com</p>
    </div>

    <div>
      <span>Contact No.</span>
      <p>1234567890</p>
    </div>

    <div>
      <span>Designation</span>
      <p>ReactJS</p>
    </div>

    <div>
      <span>Address</span>
      <p>
        914, Maple Trade Ctr Rd, nr. Surdhara Circle,
        Memnagar, Ahmedabad, Gujarat 380052
      </p>
    </div>
  </div>
</div>
<div className="vendor-card">
  <h3 className="vendor-card-title">Legalize Document</h3>

  <div className="vendor-info-list">
    <div>
      <span>GSTIN No.</span>
      <p>27AAAAA0267HZ2N</p>
    </div>

    <div>
      <span>CIN No.</span>
      <p>L01631KA2010PTC096843</p>
    </div>

    <div>
      <span>PAN No.</span>
      <p>AACHA7027H</p>
    </div>

    <div>
      <span>Udyam Registration No.</span>
      <p>UDYAM-XX-00-0000000</p>
    </div>

    <div>
      <span>DIN Registration No.</span>
      <p>CBIC-YYYY-MM-ZZDR-NNNN</p>
    </div>
  </div>
</div>
<div className="vendor-card">
  <h3 className="vendor-card-title">Escrow Bank Details</h3>

  <div className="vendor-info-list">
    <div>
      <span>Bank Name</span>
      <p>HDFC Bank</p>
    </div>

    <div>
      <span>Branch Name</span>
      <p>Memnagar Branch</p>
    </div>

    <div>
      <span>Account Number</span>
      <p>XXXXXXXXXXXX4589</p>
    </div>

    <div>
      <span>IFSC Code</span>
      <p>HDFC0001234</p>
    </div>

    <div>
      <span>Account Type</span>
      <p>Escrow Account</p>
    </div>
  </div>
</div>
<div className="vendor-card">
  <h3 className="vendor-card-title">Primary Account Details</h3>

  <div className="vendor-info-list">
    <div>
      <span>Bank Name</span>
      <p>ICICI Bank</p>
    </div>

    <div>
      <span>Branch Name</span>
      <p>Satellite Branch</p>
    </div>

    <div>
      <span>Account Number</span>
      <p>XXXXXXXXXXXX8742</p>
    </div>

    <div>
      <span>IFSC Code</span>
      <p>ICIC0000785</p>
    </div>

    <div>
      <span>Account Type</span>
      <p>Current Account</p>
    </div>
  </div>
</div>
<div className="vendor-card">
  <h3 className="vendor-card-title">Secondary Account Details</h3>

  <div className="vendor-info-list">
    <div>
      <span>Bank Name</span>
      <p>SBI Bank</p>
    </div>

    <div>
      <span>Branch Name</span>
      <p>Vastrapur Branch</p>
    </div>

    <div>
      <span>Account Number</span>
      <p>XXXXXXXXXXXX3321</p>
    </div>

    <div>
      <span>IFSC Code</span>
      <p>SBIN0004567</p>
    </div>

    <div>
      <span>Account Type</span>
      <p>Savings Account</p>
    </div>
  </div>
</div>
      </div>
      <WithdrawalModal
  open={openWithdrawModal}
  onClose={() => setOpenWithdrawModal(false)}
/>
    </div>
    
  );
};

export default VendorDetails;

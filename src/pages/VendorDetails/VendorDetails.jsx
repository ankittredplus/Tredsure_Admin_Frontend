import React, { useState, useRef } from "react";
import FinancialYearModal from "../../components/Vendor/FinancialYearModal";
import { useParams } from "react-router-dom";
import "./VendorDetails.css";
import { useNavigate } from "react-router-dom";
import WithdrawalModal from "../../components/Vendor/WithdrawalModal";
import InfoRow from "./InfoRow";
const VendorDetails = () => {
    const navigate = useNavigate();
    const [openFinancialModal, setOpenFinancialModal] = useState(false);
    const [openWithdrawModal, setOpenWithdrawModal] = useState(false);
    const { vendorType, id } = useParams();
    const btnRef = useRef();
    console.log(openFinancialModal);

  return (
    <div className="vendor-details-page">
      {/* Header Card */}
      <div className="vendor-details-header">
        <div className="vendor-basic-info">
  <div className="vendor-logo">LOGO</div>

  <div>
    <h2>Dinjan Infotech Private Limited</h2>

    <p>
      <span className="label">Vendor Wallet Balance  </span>
      <span className="value">₹10,12,052.56</span>
    </p>

    <p>
      <span className="label">Business Category  </span>
      <span className="value">Sole Proprietorship</span>
    </p>

    <p>
      <span className="label">Founded Date  </span>
      <span className="value">18/06/2023</span>
    </p>

    <p>
      <span className="label">Registered with Tredsure Date  </span>
      <span className="value">25/5/2025</span>
    </p>

    <p>
      <span className="label">Tredsure Score  </span>
      <span className="value">08/10</span>
    </p>
  </div>
</div>

        <div className="vendor-header-actions">
          <button
  onClick={() => navigate(`/vendor/${vendorType}/${id}/deals`)}
>
  List of Deals
</button>
<button
  ref={btnRef}
  onClick={() => setOpenFinancialModal(true)}
>
  Company Financial Details
</button>

{openFinancialModal && (
  <FinancialYearModal
    open={openFinancialModal}
    anchorRef={btnRef}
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
    <InfoRow label="Industry Type" value="Information Technology (IT)" />
    <InfoRow label="City" value="Ahmedabad" />
    <InfoRow label="State" value="Gujarat" />
    <InfoRow label="Website" value="www.dinjaninfotech.com" />
    <InfoRow label="Pincode" value="380052" />
    <InfoRow
      label="Address"
      value="914, Maple Trade Ctr Rd, nr. Surdhara Circle, Memnagar, Ahmedabad, Gujarat 380052"
    />
  </div>
</div>
<div className="vendor-card">
  <h3 className="vendor-card-title">Author Person Details</h3>

  <div className="vendor-info-list">
    <InfoRow label="Name" value="Hardik Radadiya" />
    <InfoRow label="Mail ID" value="hardikradadiya45@gmail.com" />
    <InfoRow label="Contact No." value="1234567890" />
    <InfoRow label="Designation" value="CEO" />
    <InfoRow
      label="Address"
      value="914, Maple Trade Ctr Rd, nr. Surdhara Circle, Memnagar, Ahmedabad, Gujarat 380052"
    />
  </div>
</div>
<div className="vendor-card">
  <h3 className="vendor-card-title">Authorized Details</h3>

  <div className="vendor-info-list">
    <InfoRow label="Contact Person Name" value="William John Sharp" />
    <InfoRow label="Mail ID" value="shanghaielectricindia@gmail.com" />
    <InfoRow label="Contact No." value="1234567890" />
    <InfoRow label="Designation" value="ReactJS" />
    <InfoRow
      label="Address"
      value="914, Maple Trade Ctr Rd, nr. Surdhara Circle, Memnagar, Ahmedabad, Gujarat 380052"
    />
  </div>
</div>
<div className="vendor-card">
  <h3 className="vendor-card-title">Legalize Document</h3>

  <div className="vendor-info-list">
    <InfoRow label="GSTIN No." value="27AAAAA0267HZ2N" />
    <InfoRow label="CIN No." value="L01631KA2010PTC096843" />
    <InfoRow label="PAN No." value="AACHA7027H" />
    <InfoRow label="Udyam Registration No." value="UDYAM-XX-00-0000000" />
    <InfoRow label="DIN Registration No." value="CBIC-YYYY-MM-ZZDR-NNNN" />
  </div>
</div>
<div className="vendor-card">
  <h3 className="vendor-card-title">Escrow Bank Details</h3>

  <div className="vendor-info-list">
    <InfoRow label="Bank Name" value="HDFC Bank" />
    <InfoRow label="Branch Name" value="Memnagar Branch" />
    <InfoRow label="Account Number" value="XXXXXXXXXXXX4589" />
    <InfoRow label="IFSC Code" value="HDFC0001234" />
    <InfoRow label="Account Type" value="Escrow Account" />
  </div>
</div>
<div className="vendor-card">
  <h3 className="vendor-card-title">Primary Account Details</h3>

  <div className="vendor-info-list">
    <InfoRow label="Bank Name" value="ICICI Bank" />
    <InfoRow label="Branch Name" value="Satellite Branch" />
    <InfoRow label="Account Number" value="XXXXXXXXXXXX8742" />
    <InfoRow label="IFSC Code" value="ICIC0000785" />
    <InfoRow label="Account Type" value="Current Account" />
  </div>
</div>
<div className="vendor-card">
  <h3 className="vendor-card-title">Secondary Account Details</h3>

  <div className="vendor-info-list">
    <InfoRow label="Bank Name" value="SBI Bank" />
    <InfoRow label="Branch Name" value="Vastrapur Branch" />
    <InfoRow label="Account Number" value="XXXXXXXXXXXX3321" />
    <InfoRow label="IFSC Code" value="SBIN0004567" />
    <InfoRow label="Account Type" value="Savings Account" />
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

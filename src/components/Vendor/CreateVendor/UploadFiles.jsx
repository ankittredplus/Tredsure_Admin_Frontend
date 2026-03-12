import React from "react";
import "./UploadFiles.css";

const UploadFiles = () => {
  return (
    <div className="vendor-form-card">
      <h3 className="vendor-form-title">Upload Files</h3>
      <div className="upload-section">
        {/* Company Information & KYC */}
        <div className="upload-block">
          <h4>Company Information & KYC *</h4>
          <div className="upload-grid">
            <div className="upload-item">Company/Factory Photographs</div>
            <div className="upload-item">Authorized Person Photo</div>
            <div className="upload-item">Product catalogues</div>
            <div className="upload-item">Certificate of Incorporation</div>
            <div className="upload-item">PAN Cards of Director</div>
            <div className="upload-item">
              Director & Shareholding Details on Company Letterhead
            </div>
          </div>
        </div>

        {/* KYB Documents */}
        <div className="upload-block">
          <h4>KYB Documents *</h4>
          <div className="upload-grid">
            <div className="upload-item">Pan card</div>
            <div className="upload-item">Udyam Certificate</div>
            <div className="upload-item">CIN Certificate</div>
            <div className="upload-item">Passports</div>
            <div className="upload-item">DIN Certificate</div>
            <div className="upload-item">GST Certificate</div>
          </div>
        </div>

        {/* Legal & Statutory Declarations */}
        <div className="upload-block">
          <h4>Legal & Statutory Declarations *</h4>
          <div className="upload-grid">
            <div className="upload-item">MOU Certificates</div>
            <div className="upload-item">Cancelled cheques</div>
            <div className="upload-item">Business licenses</div>
            <div className="upload-item">CIBIL Scores</div>
          </div>
        </div>

        {/* Financial Documents */}
        <div className="upload-block">
          <h4>Financials Documents *</h4>
          <div className="upload-grid">
            <div className="upload-item">3 Years P&L statements</div>
            <div className="upload-item">3 Years Balance sheets</div>
            <div className="upload-item">3 Years ITR</div>
            <div className="upload-item">6 Month Bank Statements</div>
            <div className="upload-item">Sanction Letters</div>
            <div className="upload-item">Upcoming 2-Year Projection</div>
            <div className="upload-item">Director’s Net Worth Certification</div>
            <div className="upload-item">Company Net Worth Certification</div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default UploadFiles;

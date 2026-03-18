import React from "react";
import "./UploadFiles.css";
import UploadIcon from "../../../assets/images/upload.png";
const UploadFiles = ({ formData, setFormData }) => {

  const handleFileChange = (field, file) => {
    setFormData({
      ...formData,
      [field]: file
    });
  };

  return (
    <div className="vendor-form-card">
      <h3 className="vendor-form-title">Upload Files</h3>

      <div className="upload-section">

        {/* Company Information & KYC */}
        <div className="upload-block">
          <h4>
  Company Information & KYC <span className="required">*</span>
</h4>

          <div className="upload-grid">

            <label className="upload-item">
              <img src={UploadIcon} alt="upload" />
              Company/Factory Photographs
              <input
                type="file"
                hidden
                onChange={(e) =>
                  handleFileChange("companyPhotos", e.target.files[0])
                }
              />
            </label>

            <label className="upload-item">
              <img src={UploadIcon} alt="upload" />
              Authorized Person Photo
              <input
                type="file"
                hidden
                onChange={(e) =>
                  handleFileChange("authorizedPersonPhoto", e.target.files[0])
                }
              />
            </label>

            <label className="upload-item">
              <img src={UploadIcon} alt="upload" />
              Product catalogues
              <input
                type="file"
                hidden
                onChange={(e) =>
                  handleFileChange("productCatalogues", e.target.files[0])
                }
              />
            </label>

            <label className="upload-item">
              <img src={UploadIcon} alt="upload" />
              Certificate of Incorporation
              <input
                type="file"
                hidden
                onChange={(e) =>
                  handleFileChange("certificateOfIncorporation", e.target.files[0])
                }
              />
            </label>

            <label className="upload-item">
              <img src={UploadIcon} alt="upload" />
              PAN Cards of Director
              <input
                type="file"
                hidden
                onChange={(e) =>
                  handleFileChange("directorPanCards", e.target.files[0])
                }
              />
            </label>

            <label className="upload-item">
              <img src={UploadIcon} alt="upload" />
              Director & Shareholding Details
              <input
                type="file"
                hidden
                onChange={(e) =>
                  handleFileChange("shareholdingDetails", e.target.files[0])
                }
              />
            </label>

          </div>
        </div>

        {/* KYB Documents */}
        <div className="upload-block">
          <h4>
  KYB Documents <span className="required">*</span>
</h4>

          <div className="upload-grid">

            <label className="upload-item">
              <img src={UploadIcon} alt="upload" />
              Pan card
              <input
                type="file"
                hidden
                onChange={(e) =>
                  handleFileChange("panCard", e.target.files[0])
                }
              />
            </label>

            <label className="upload-item">
              <img src={UploadIcon} alt="upload" />
              
              Udyam Certificate
              <input
                type="file"
                hidden
                onChange={(e) =>
                  handleFileChange("udyamCertificate", e.target.files[0])
                }
              />
            </label>

            <label className="upload-item">
              <img src={UploadIcon} alt="upload" />
              CIN Certificate
              <input
                type="file"
                hidden
                onChange={(e) =>
                  handleFileChange("cinCertificate", e.target.files[0])
                }
              />
            </label>

            <label className="upload-item">
              <img src={UploadIcon} alt="upload" />
              Passports
              <input
                type="file"
                hidden
                onChange={(e) =>
                  handleFileChange("passports", e.target.files[0])
                }
              />
            </label>

            <label className="upload-item">
              <img src={UploadIcon} alt="upload" />
              DIN Certificate
              <input
                type="file"
                hidden
                onChange={(e) =>
                  handleFileChange("dinCertificate", e.target.files[0])
                }
              />
            </label>

            <label className="upload-item">
              <img src={UploadIcon} alt="upload" />
              GST Certificate
              <input
                type="file"
                hidden
                onChange={(e) =>
                  handleFileChange("gstCertificate", e.target.files[0])
                }
              />
            </label>

          </div>
        </div>

        {/* Legal */}
        <div className="upload-block">
          <h4>
  Legal & Statutory Declarations <span className="required">*</span>
</h4>

          <div className="upload-grid">

            <label className="upload-item">
              <img src={UploadIcon} alt="upload" />
              MOU Certificates
              <input
                type="file"
                hidden
                onChange={(e) =>
                  handleFileChange("mouCertificates", e.target.files[0])
                }
              />
            </label>

            <label className="upload-item">
              <img src={UploadIcon} alt="upload" />
              Cancelled cheques
              <input
                type="file"
                hidden
                onChange={(e) =>
                  handleFileChange("cancelledCheques", e.target.files[0])
                }
              />
            </label>

            <label className="upload-item">
              <img src={UploadIcon} alt="upload" />
              Business licenses
              <input
                type="file"
                hidden
                onChange={(e) =>
                  handleFileChange("businessLicenses", e.target.files[0])
                }
              />
            </label>

            <label className="upload-item">
              <img src={UploadIcon} alt="upload" />
              CIBIL Scores
              <input
                type="file"
                hidden
                onChange={(e) =>
                  handleFileChange("cibilScores", e.target.files[0])
                }
              />
            </label>

          </div>
        </div>

        {/* Financial */}
        <div className="upload-block">
          <h4>
  Financials Documents <span className="required">*</span>
</h4>

          <div className="upload-grid">

            <label className="upload-item">
              <img src={UploadIcon} alt="upload" />
              3 Years P&L statements
              <input
                type="file"
                hidden
                onChange={(e) =>
                  handleFileChange("plStatements", e.target.files[0])
                }
              />
            </label>

            <label className="upload-item">
              <img src={UploadIcon} alt="upload" />
              3 Years Balance sheets
              <input
                type="file"
                hidden
                onChange={(e) =>
                  handleFileChange("balanceSheets", e.target.files[0])
                }
              />
            </label>

            <label className="upload-item">
              <img src={UploadIcon} alt="upload" />
              3 Years ITR
              <input
                type="file"
                hidden
                onChange={(e) =>
                  handleFileChange("itrDocuments", e.target.files[0])
                }
              />
            </label>

            <label className="upload-item">
              <img src={UploadIcon} alt="upload" />
              6 Month Bank Statements
              <input
                type="file"
                hidden
                onChange={(e) =>
                  handleFileChange("bankStatements", e.target.files[0])
                }
              />
            </label>

            <label className="upload-item">
              <img src={UploadIcon} alt="upload" />
              Sanction Letters
              <input
                type="file"
                hidden
                onChange={(e) =>
                  handleFileChange("sanctionLetters", e.target.files[0])
                }
              />
            </label>

            <label className="upload-item">
              <img src={UploadIcon} alt="upload" />
              Upcoming 2-Year Projection
              <input
                type="file"
                hidden
                onChange={(e) =>
                  handleFileChange("futureProjections", e.target.files[0])
                }
              />
            </label>

          </div>
        </div>

      </div>
    </div>
  );
};

export default UploadFiles;
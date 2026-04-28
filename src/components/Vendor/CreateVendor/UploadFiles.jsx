import React from "react";
import "./UploadFiles.css";
import UploadIcon from "../../../assets/images/upload.png";
const UploadFiles = ({ formData, setFormData, errors, setErrors }) => {

  const handleFileChange = (field, file) => {
    setFormData((prev) => ({
      ...prev,
      [field]: file
    }));
  };

  return (
    <div className="vendor-form-card">
      <h3 className="vendor-form-title">Upload Files</h3>

      <div className="upload-section">

        {/* Company Information */}
        <div className="upload-block">
          <h4>
            Company Information <span className="required">*</span>
          </h4>
          <div className="upload-grid">

            <div className="form-group">
              <label className={`upload-item ${errors.companyPhotos ? "input-error" : ""} ${formData.companyPhotos ? "filled" : "placeholder"}`}>
                <img src={UploadIcon} alt="upload" />
                {formData.companyPhotos?.name || "Company Photographs"}
                <input
                  type="file"
                  hidden
                  onChange={(e) => {
                    handleFileChange("companyPhotos", e.target.files[0]);
                    setErrors((prev) => ({ ...prev, companyPhotos: "" }));
                  }}
                />
              </label>
              {errors.companyPhotos && <small className="error">{errors.companyPhotos}</small>}
            </div>

            <div className="form-group">
              <label className={`upload-item ${errors.productCatalogues ? "input-error" : ""} ${formData.productCatalogues ? "filled" : "placeholder"}`}>
                <img src={UploadIcon} alt="upload" />
                {formData.productCatalogues?.name || " Product Catalogues"}
                <input
                  type="file"
                  hidden
                  onChange={(e) => {
                    handleFileChange("productCatalogues", e.target.files[0]);
                    setErrors((prev) => ({ ...prev, productCatalogues: "" }));
                  }}
                />
              </label>
              {errors.productCatalogues && <small className="error">{errors.productCatalogues}</small>}
            </div>

            <div className="form-group">
              <label className={`upload-item ${errors.certificateOfIncorporation ? "input-error" : ""} ${formData.certificateOfIncorporation ? "filled" : "placeholder"}`}>
                <img src={UploadIcon} alt="upload" />
                {formData.certificateOfIncorporation?.name || "Certificate of Incorporation"}
                <input
                  type="file"
                  hidden
                  onChange={(e) => {
                    handleFileChange("certificateOfIncorporation", e.target.files[0]);
                    setErrors((prev) => ({ ...prev, certificateOfIncorporation: "" }));
                  }}
                />
              </label>
              {errors.certificateOfIncorporation && <small className="error">{errors.certificateOfIncorporation}</small>}
            </div>

            <div className="form-group">
              <label className={`upload-item ${errors.directorPanCards ? "input-error" : ""} ${formData.directorPanCards ? "filled" : "placeholder"}`}>
                <img src={UploadIcon} alt="upload" />
                {formData.directorPanCards?.name || "PAN Cards of Director"}
                <input
                  type="file"
                  hidden
                  onChange={(e) => {
                    handleFileChange("directorPanCards", e.target.files[0]);
                    setErrors((prev) => ({ ...prev, directorPanCards: "" }));
                  }}
                />
              </label>
              {errors.directorPanCards && <small className="error">{errors.directorPanCards}</small>}
            </div>

            <div className="form-group">
              <label className={`upload-item ${errors.shareholdingDetails ? "input-error" : ""} ${formData.shareholdingDetails ? "filled" : "placeholder"}`}>
                <img src={UploadIcon} alt="upload" />
                {formData.shareholdingDetails?.name || "Director & Shareholding Details on Company Letterhead"}
                <input
                  type="file"
                  hidden
                  onChange={(e) => {
                    handleFileChange("shareholdingDetails", e.target.files[0]);
                    setErrors((prev) => ({ ...prev, shareholdingDetails: "" }));
                  }}
                />
              </label>
              {errors.shareholdingDetails && <small className="error">{errors.shareholdingDetails}</small>}
            </div>

          </div>
        </div>

        {/* KYB Documents */}
        <div className="upload-block">
          <h4>
            KYB Documents <span className="required">*</span>
          </h4>

          <div className="upload-grid">

            <div className="form-group">
              <label className={`upload-item ${errors.udyamCertificate ? "input-error" : ""} ${formData.udyamCertificate ? "filled" : "placeholder"}`}>
                <img src={UploadIcon} alt="upload" />
                {formData.udyamCertificate?.name || "Udyam Certificate"}
                <input
                  type="file"
                  hidden
                  onChange={(e) => {
                    handleFileChange("udyamCertificate", e.target.files[0]);
                    setErrors((prev) => ({ ...prev, udyamCertificate: "" }));
                  }}
                />
              </label>
              {errors.udyamCertificate && <small className="error">{errors.udyamCertificate}</small>}
            </div>

            <div className="form-group">
              <label className={`upload-item ${errors.panCard ? "input-error" : ""} ${formData.panCard ? "filled" : "placeholder"}`}>
                <img src={UploadIcon} alt="upload" />
                {formData.panCard?.name || "Company PAN Card"}
                <input
                  type="file"
                  hidden
                  onChange={(e) => {
                    handleFileChange("panCard", e.target.files[0]);
                    setErrors((prev) => ({ ...prev, panCard: "" }));
                  }}
                />
              </label>
              {errors.panCard && <small className="error">{errors.panCard}</small>}
            </div>

            <div className="form-group">
              <label className={`upload-item ${errors.cinCertificate ? "input-error" : ""} ${formData.cinCertificate ? "filled" : "placeholder"}`}>
                <img src={UploadIcon} alt="upload" />
                {formData.cinCertificate?.name || "CIN Certificate"}
                <input
                  type="file"
                  hidden
                  onChange={(e) => {
                    handleFileChange("cinCertificate", e.target.files[0]);
                    setErrors((prev) => ({ ...prev, cinCertificate: "" }));
                  }}
                />
              </label>
              {errors.cinCertificate && <small className="error">{errors.cinCertificate}</small>}
            </div>

            <div className="form-group">
              <label className={`upload-item ${errors.businessAddressProof ? "input-error" : ""} ${formData.businessAddressProof ? "filled" : "placeholder"}`}>
                <img src={UploadIcon} alt="upload" />
                {formData.businessAddressProof?.name || "Business Address Proof"}
                <input
                  type="file"
                  hidden
                  onChange={(e) => {
                    handleFileChange("businessAddressProof", e.target.files[0]);
                    setErrors((prev) => ({ ...prev, businessAddressProof: "" }));
                  }}
                />
              </label>
              {errors.businessAddressProof && <small className="error">{errors.businessAddressProof}</small>}
            </div>

            <div className="form-group">
              <label className={`upload-item ${errors.dinCertificate ? "input-error" : ""} ${formData.dinCertificate ? "filled" : "placeholder"}`}>
                <img src={UploadIcon} alt="upload" />
                {formData.dinCertificate?.name || "DIN Certificate"}
                <input
                  type="file"
                  hidden
                  onChange={(e) => {
                    handleFileChange("dinCertificate", e.target.files[0]);
                    setErrors((prev) => ({ ...prev, dinCertificate: "" }));
                  }}
                />
              </label>
              {errors.dinCertificate && <small className="error">{errors.dinCertificate}</small>}
            </div>

            <div className="form-group">
              <label className={`upload-item ${errors.gstCertificate ? "input-error" : ""} ${formData.gstCertificate ? "filled" : "placeholder"}`}>
                <img src={UploadIcon} alt="upload" />
                {formData.gstCertificate?.name || "GST Certificate"}
                <input
                  type="file"
                  hidden
                  onChange={(e) => {
                    handleFileChange("gstCertificate", e.target.files[0]);
                    setErrors((prev) => ({ ...prev, gstCertificate: "" }));
                  }}
                />
              </label>
              {errors.gstCertificate && <small className="error">{errors.gstCertificate}</small>}
            </div>

          </div>
        </div>

        {/* Owner KYC Document */}
        <div className="upload-block">
          <h4>
            Owner KYC Document <span className="required">*</span>
          </h4>

          <div className="upload-grid">

            <div className="form-group">
              <label className={`upload-item ${errors.panCard ? "input-error" : ""} ${formData.panCard ? "filled" : "placeholder"}`}>
                <img src={UploadIcon} alt="upload" />
                {formData.panCard?.name || "Pan card"}
                <input
                  type="file"
                  hidden
                  onChange={(e) => {
                    handleFileChange("panCard", e.target.files[0]);
                    setErrors((prev) => ({ ...prev, panCard: "" }));
                  }}
                />
              </label>
              {errors.panCard && <small className="error">{errors.panCard}</small>}
            </div>

            <div className="form-group">
              <label className={`upload-item ${errors.adhaarCard ? "input-error" : ""} ${formData.adhaarCard ? "filled" : "placeholder"}`}>
                <img src={UploadIcon} alt="upload" />
                {formData.adhaarCard?.name || "Adhaar Card"}
                <input
                  type="file"
                  hidden
                  onChange={(e) => {
                    handleFileChange("adhaarCard", e.target.files[0]);
                    setErrors((prev) => ({ ...prev, adhaarCard: "" }));
                  }}
                />
              </label>
              {errors.adhaarCard && <small className="error">{errors.adhaarCard}</small>}
            </div>

            <div className="form-group">
              <label className={`upload-item ${errors.passports ? "input-error" : ""} ${formData.passports ? "filled" : "placeholder"}`}>
                <img src={UploadIcon} alt="upload" />
                {formData.passports?.name || "Passports"}
                <input
                  type="file"
                  hidden
                  onChange={(e) => {
                    handleFileChange("passports", e.target.files[0]);
                    setErrors((prev) => ({ ...prev, passports: "" }));
                  }}
                />
              </label>
              {errors.passports && <small className="error">{errors.passports}</small>}
            </div>

            <div className="form-group">
              <label className={`upload-item ${errors.residentialProof ? "input-error" : ""} ${formData.residentialProof ? "filled" : "placeholder"}`}>
                <img src={UploadIcon} alt="upload" />
                {formData.residentialProof?.name || "Residential Proof"}
                <input
                  type="file"
                  hidden
                  onChange={(e) => {
                    handleFileChange("residentialProof", e.target.files[0]);
                    setErrors((prev) => ({ ...prev, residentialProof: "" }));
                  }}
                />
              </label>
              {errors.residentialProof && <small className="error">{errors.residentialProof}</small>}
            </div>

          </div>
        </div>

        {/* Authorized KYC Document */}
        <div className="upload-block">
          <h4>
            Authorized KYC Document <span className="required">*</span>
          </h4>

          <div className="upload-grid">

            <div className="form-group">
              <label className={`upload-item ${errors.panCard ? "input-error" : ""} ${formData.panCard ? "filled" : "placeholder"}`}>
                <img src={UploadIcon} alt="upload" />
                {formData.panCard?.name || "Pan card"}
                <input
                  type="file"
                  hidden
                  onChange={(e) => {
                    handleFileChange("panCard", e.target.files[0]);
                    setErrors((prev) => ({ ...prev, panCard: "" }));
                  }}
                />
              </label>
              {errors.panCard && <small className="error">{errors.panCard}</small>}
            </div>

            <div className="form-group">
              <label className={`upload-item ${errors.adhaarCard ? "input-error" : ""} ${formData.adhaarCard ? "filled" : "placeholder"}`}>
                <img src={UploadIcon} alt="upload" />
                {formData.adhaarCard?.name || "Adhaar Card"}
                <input
                  type="file"
                  hidden
                  onChange={(e) => {
                    handleFileChange("adhaarCard", e.target.files[0]);
                    setErrors((prev) => ({ ...prev, adhaarCard: "" }));
                  }}
                />
              </label>
              {errors.adhaarCard && <small className="error">{errors.adhaarCard}</small>}
            </div>

            <div className="form-group">
              <label className={`upload-item ${errors.passports ? "input-error" : ""} ${formData.passports ? "filled" : "placeholder"}`}>
                <img src={UploadIcon} alt="upload" />
                {formData.passports?.name || "Passports"}
                <input
                  type="file"
                  hidden
                  onChange={(e) => {
                    handleFileChange("passports", e.target.files[0]);
                    setErrors((prev) => ({ ...prev, passports: "" }));
                  }}
                />
              </label>
              {errors.passports && <small className="error">{errors.passports}</small>}
            </div>

            <div className="form-group">
              <label className={`upload-item ${errors.residentialProof ? "input-error" : ""} ${formData.residentialProof ? "filled" : "placeholder"}`}>
                <img src={UploadIcon} alt="upload" />
                {formData.residentialProof?.name || "Residential Proof"}
                <input
                  type="file"
                  hidden
                  onChange={(e) => {
                    handleFileChange("residentialProof", e.target.files[0]);
                    setErrors((prev) => ({ ...prev, residentialProof: "" }));
                  }}
                />
              </label>
              {errors.residentialProof && <small className="error">{errors.residentialProof}</small>}
            </div>

          </div>
        </div>

        {/* Legal */}
        <div className="upload-block">
          <h4>
            Legal & Statutory Declarations <span className="required">*</span>
          </h4>

          <div className="upload-grid">

            <div className="form-group">
              <label className={`upload-item ${errors.mouCertificates ? "input-error" : ""} ${formData.mouCertificates ? "filled" : "placeholder"}`}>
                <img src={UploadIcon} alt="upload" />
                {formData.mouCertificates?.name || "MOU"}
                <input
                  type="file"
                  hidden
                  onChange={(e) => {
                    handleFileChange("mouCertificates", e.target.files[0]);
                    setErrors((prev) => ({ ...prev, mouCertificates: "" }));
                  }}
                />
              </label>
              {errors.mouCertificates && <small className="error">{errors.mouCertificates}</small>}
            </div>

            <div className="form-group">
              <label className={`upload-item ${errors.vendorSla ? "input-error" : ""} ${formData.vendorSla ? "filled" : "placeholder"}`}>
                <img src={UploadIcon} alt="upload" />
                {formData.vendorSla?.name || "Vendor SLA"}
                <input
                  type="file"
                  hidden
                  onChange={(e) => {
                    handleFileChange("vendorSla", e.target.files[0]);
                    setErrors((prev) => ({ ...prev, vendorSla: "" }));
                  }}
                />
              </label>
              {errors.vendorSla && <small className="error">{errors.vendorSla}</small>}
            </div>

            <div className="form-group">
              <label className={`upload-item ${errors.blankSignedCheques ? "input-error" : ""} ${formData.blankSignedCheques ? "filled" : "placeholder"}`}>
                <img src={UploadIcon} alt="upload" />
                {formData.blankSignedCheques?.name || "Blank Signed Cheques"}
                <input
                  type="file"
                  hidden
                  onChange={(e) => {
                    handleFileChange("blankSignedCheques", e.target.files[0]);
                    setErrors((prev) => ({ ...prev, blankSignedCheques: "" }));
                  }}
                />
              </label>
              {errors.blankSignedCheques && <small className="error">{errors.blankSignedCheques}</small>}
            </div>

            <div className="form-group">
              <label className={`upload-item ${errors.businessLicenses ? "input-error" : ""} ${formData.businessLicenses ? "filled" : "placeholder"}`}>
                <img src={UploadIcon} alt="upload" />
                {formData.businessLicenses?.name || "Business Licenses"}
                <input
                  type="file"
                  hidden
                  onChange={(e) => {
                    handleFileChange("businessLicenses", e.target.files[0]);
                    setErrors((prev) => ({ ...prev, businessLicenses: "" }));
                  }}
                />
              </label>
              {errors.businessLicenses && <small className="error">{errors.businessLicenses}</small>}
            </div>

            <div className="form-group">
              <label className={`upload-item ${errors.cibilScores ? "input-error" : ""} ${formData.cibilScores ? "filled" : "placeholder"}`}>
                <img src={UploadIcon} alt="upload" />
                {formData.cibilScores?.name || "Cibil Scores"}
                <input
                  type="file"
                  hidden
                  onChange={(e) => {
                    handleFileChange("cibilScores", e.target.files[0]);
                    setErrors((prev) => ({ ...prev, cibilScores: "" }));
                  }}
                />
              </label>
              {errors.cibilScores && <small className="error">{errors.cibilScores}</small>}
            </div>

          </div>
        </div>

        {/* Financial */}
        <div className="upload-block">
          <h4>
            Financials Documents <span className="required">*</span>
          </h4>

          <div className="upload-grid">

            <div className="form-group">
              <label className={`upload-item ${errors.plStatements ? "input-error" : ""} ${formData.plStatements?.length > 0 ? "filled" : "placeholder"}`}>
                <img src={UploadIcon} alt="upload" />
                {formData.plStatements?.length > 0
                  ? formData.plStatements.map(f => f.name).join(", ")
                  : "3 Years P&L Statements"}
                <input
                  type="file"
                  hidden
                  multiple
                  onChange={(e) => {
                    const newFiles = Array.from(e.target.files);

                    handleFileChange("plStatements", [
                      ...(formData.plStatements || []),
                      ...newFiles
                    ]);

                    setErrors((prev) => ({ ...prev, plStatements: "" }));
                  }}
                />
              </label>
              {errors.plStatements && <small className="error">{errors.plStatements}</small>}
            </div>

            <div className="form-group">
              <label
                className={`upload-item ${errors.balanceSheets ? "input-error" : ""
                  } ${formData.balanceSheets?.length ? "filled" : "placeholder"
                  }`}
              >
                <img src={UploadIcon} alt="upload" />

                {formData.balanceSheets?.length
                  ? formData.balanceSheets.map(f => f.name).join(", ")
                  : "3 Years Balance Sheets"}

                <input
                  type="file"
                  hidden
                  multiple  
                  onChange={(e) => {
                    const newFiles = Array.from(e.target.files);

                    handleFileChange("balanceSheets", [
                      ...(formData.balanceSheets || []),
                      ...newFiles
                    ]);

                    setErrors((prev) => ({ ...prev, balanceSheets: "" }));
                  }}
                />
              </label>

              {errors.balanceSheets && (
                <small className="error">{errors.balanceSheets}</small>
              )}
            </div>

            <div className="form-group">
              <label
                className={`upload-item ${errors.itrDocuments ? "input-error" : ""
                  } ${formData.itrDocuments?.length ? "filled" : "placeholder"
                  }`}
              >
                <img src={UploadIcon} alt="upload" />

                {formData.itrDocuments?.length
                  ? formData.itrDocuments.map(f => f.name).join(", ")
                  : "3 Years ITR here"}

                <input
                  type="file"
                  hidden
                  multiple   
                  onChange={(e) => {
                    const newFiles = Array.from(e.target.files);

                    handleFileChange("itrDocuments", [
                      ...(formData.itrDocuments || []),
                      ...newFiles
                    ]);

                    setErrors((prev) => ({ ...prev, itrDocuments: "" }));
                  }}
                />
              </label>

              {errors.itrDocuments && (
                <small className="error">{errors.itrDocuments}</small>
              )}
            </div>

            <div className="form-group">
              <label
                className={`upload-item ${errors.bankStatements ? "input-error" : ""
                  } ${formData.bankStatements?.length ? "filled" : "placeholder"
                  }`}
              >
                <img src={UploadIcon} alt="upload" />

                {formData.bankStatements?.length
                  ? formData.bankStatements.map(f => f.name).join(", ")
                  : "6 Month Bank Statements"}

                <input
                  type="file"
                  hidden
                  multiple
                  onChange={(e) => {
                    const newFiles = Array.from(e.target.files);

                    handleFileChange("bankStatements", [
                      ...(formData.bankStatements || []),
                      ...newFiles
                    ]);

                    setErrors((prev) => ({ ...prev, bankStatements: "" }));
                  }}
                />
              </label>

              {errors.bankStatements && (
                <small className="error">{errors.bankStatements}</small>
              )}
            </div>

            <div className="form-group">
              <label className={`upload-item ${errors.sanctionLetters ? "input-error" : ""} ${formData.sanctionLetters ? "filled" : "placeholder"}`}>
                <img src={UploadIcon} alt="upload" />
                {formData.sanctionLetters?.name || "Sanction Letters"}
                <input
                  type="file"
                  hidden
                  onChange={(e) => {
                    handleFileChange("sanctionLetters", e.target.files[0]);
                    setErrors((prev) => ({ ...prev, sanctionLetters: "" }));
                  }}
                />
              </label>
              {errors.sanctionLetters && <small className="error">{errors.sanctionLetters}</small>}
            </div>

            <div className="form-group">
              <label className={`upload-item ${errors.directorNetWorthCertification ? "input-error" : ""} ${formData.directorNetWorthCertification ? "filled" : "placeholder"}`}>
                <img src={UploadIcon} alt="upload" />
                {formData.directorNetWorthCertification?.name || "Director’s Net Worth Certification"}
                <input
                  type="file"
                  hidden
                  onChange={(e) => {
                    handleFileChange("directorNetWorthCertification", e.target.files[0]);
                    setErrors((prev) => ({ ...prev, directorNetWorthCertification: "" }));
                  }}
                />
              </label>
              {errors.directorNetWorthCertification && <small className="error">{errors.directorNetWorthCertification}</small>}
            </div>

            <div className="form-group">
              <label className={`upload-item ${errors.companyNetWorthCertification ? "input-error" : ""} ${formData.companyNetWorthCertification ? "filled" : "placeholder"}`}>
                <img src={UploadIcon} alt="upload" />
                {formData.companyNetWorthCertification?.name || "Company Net Worth Certification"}
                <input
                  type="file"
                  hidden
                  onChange={(e) => {
                    handleFileChange("companyNetWorthCertification", e.target.files[0]);
                    setErrors((prev) => ({ ...prev, companyNetWorthCertification: "" }));
                  }}
                />
              </label>
              {errors.companyNetWorthCertification && <small className="error">{errors.companyNetWorthCertification}</small>}
            </div>

            <div className="form-group">
              <label className={`upload-item ${errors.tredSureScoreDocument ? "input-error" : ""} ${formData.tredSureScoreDocument ? "filled" : "placeholder"}`}>
                <img src={UploadIcon} alt="upload" />
                {formData.tredSureScoreDocument?.name || "TredSure Score Document"}
                <input
                  type="file"
                  hidden
                  onChange={(e) => {
                    handleFileChange("tredSureScoreDocument", e.target.files[0]);
                    setErrors((prev) => ({ ...prev, tredSureScoreDocument: "" }));
                  }}
                />
              </label>
              {errors.tredSureScoreDocument && <small className="error">{errors.tredSureScoreDocument}</small>}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default UploadFiles;
import React from "react";
import "./UploadFiles.css";
import UploadIcon from "../../../assets/images/upload.png";
const UploadFiles = ({ formData, setFormData, errors, setErrors }) => {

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

    <div className="form-group">
      <label className={`upload-item ${errors.companyPhotos ? "input-error" : ""}`}>
        <img src={UploadIcon} alt="upload" />
        {formData.companyPhotos?.name || "Drop Company/Factory Photographs here"}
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
      <label className={`upload-item ${errors.authorizedPersonPhoto ? "input-error" : ""}`}>
        <img src={UploadIcon} alt="upload" />
  {formData.authorizedPersonPhoto?.name || " Drop Authorized Person Photo here"}
        <input
          type="file"
          hidden
          onChange={(e) => {
            handleFileChange("authorizedPersonPhoto", e.target.files[0]);
            setErrors((prev) => ({ ...prev, authorizedPersonPhoto: "" }));
          }}
        />
      </label>
      {errors.authorizedPersonPhoto && <small className="error">{errors.authorizedPersonPhoto}</small>}
    </div>

    <div className="form-group">
      <label className={`upload-item ${errors.productCatalogues ? "input-error" : ""}`}>
        <img src={UploadIcon} alt="upload" />
{formData.productCatalogues?.name || "Drop Product catalogues here"}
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
      <label className={`upload-item ${errors.certificateOfIncorporation ? "input-error" : ""}`}>
        <img src={UploadIcon} alt="upload" />
       {formData.certificateOfIncorporation?.name || "Drop Certificate of Incorporation here"}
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
      <label className={`upload-item ${errors.directorPanCards ? "input-error" : ""}`}>
        <img src={UploadIcon} alt="upload" />
        {formData.directorPanCards?.name || "Drop PAN Cards of Director here"}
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
      <label className={`upload-item ${errors.shareholdingDetails ? "input-error" : ""}`}>
        <img src={UploadIcon} alt="upload" />
        {formData.shareholdingDetails?.name || "Drop Director & Shareholding Details here"}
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
      <label className={`upload-item ${errors.panCard ? "input-error" : ""}`}>
        <img src={UploadIcon} alt="upload" />
        {formData.panCard?.name || "Drop PAN Card here"}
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
      <label className={`upload-item ${errors.udyamCertificate ? "input-error" : ""}`}>
        <img src={UploadIcon} alt="upload" />
        {formData.udyamCertificate?.name || "Drop Udyam Certificate here"}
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
      <label className={`upload-item ${errors.cinCertificate ? "input-error" : ""}`}>
        <img src={UploadIcon} alt="upload" />
        {formData.cinCertificate?.name || "Drop CIN Certificate here"}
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
      <label className={`upload-item ${errors.passports ? "input-error" : ""}`}>
        <img src={UploadIcon} alt="upload" />
        {formData.passports?.name || "Drop Passports here"}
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
      <label className={`upload-item ${errors.dinCertificate ? "input-error" : ""}`}>
        <img src={UploadIcon} alt="upload" />
        {formData.dinCertificate?.name || "Drop DIN Certificate here"}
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
      <label className={`upload-item ${errors.gstCertificate ? "input-error" : ""}`}>
        <img src={UploadIcon} alt="upload" />
        {formData.gstCertificate?.name || "Drop GST Certificate here"}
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

        {/* Legal */}
<div className="upload-block">
  <h4>
    Legal & Statutory Declarations <span className="required">*</span>
  </h4>

  <div className="upload-grid">

    <div className="form-group">
      <label className={`upload-item ${errors.mouCertificates ? "input-error" : ""}`}>
        <img src={UploadIcon} alt="upload" />
        {formData.mouCertificates?.name || "Drop MOU Certificates here"}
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
      <label className={`upload-item ${errors.cancelledCheques ? "input-error" : ""}`}>
        <img src={UploadIcon} alt="upload" />
        {formData.cancelledCheques?.name || "Drop Cancelled Cheques here"}
        <input
          type="file"
          hidden
          onChange={(e) => {
            handleFileChange("cancelledCheques", e.target.files[0]);
            setErrors((prev) => ({ ...prev, cancelledCheques: "" }));
          }}
        />
      </label>
      {errors.cancelledCheques && <small className="error">{errors.cancelledCheques}</small>}
    </div>

    <div className="form-group">
      <label className={`upload-item ${errors.businessLicenses ? "input-error" : ""}`}>
        <img src={UploadIcon} alt="upload" />
        {formData.businessLicenses?.name || "Drop Business Licenses here"}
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
      <label className={`upload-item ${errors.cibilScores ? "input-error" : ""}`}>
        <img src={UploadIcon} alt="upload" />
        {formData.cibilScores?.name || "Drop CIBIL Scores here"}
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
      <label className={`upload-item ${errors.plStatements ? "input-error" : ""}`}>
        <img src={UploadIcon} alt="upload" />
        {formData.plStatements?.name || "Drop 3 Years P&L Statements here"}
        <input
          type="file"
          hidden
          onChange={(e) => {
            handleFileChange("plStatements", e.target.files[0]);
            setErrors((prev) => ({ ...prev, plStatements: "" }));
          }}
        />
      </label>
      {errors.plStatements && <small className="error">{errors.plStatements}</small>}
    </div>

    <div className="form-group">
      <label className={`upload-item ${errors.balanceSheets ? "input-error" : ""}`}>
        <img src={UploadIcon} alt="upload" />
        {formData.balanceSheets?.name || "Drop 3 Years Balance Sheets here"}
        <input
          type="file"
          hidden
          onChange={(e) => {
            handleFileChange("balanceSheets", e.target.files[0]);
            setErrors((prev) => ({ ...prev, balanceSheets: "" }));
          }}
        />
      </label>
      {errors.balanceSheets && <small className="error">{errors.balanceSheets}</small>}
    </div>

    <div className="form-group">
      <label className={`upload-item ${errors.itrDocuments ? "input-error" : ""}`}>
        <img src={UploadIcon} alt="upload" />
        {formData.itrDocuments?.name || "Drop 3 Years ITR here"}
        <input
          type="file"
          hidden
          onChange={(e) => {
            handleFileChange("itrDocuments", e.target.files[0]);
            setErrors((prev) => ({ ...prev, itrDocuments: "" }));
          }}
        />
      </label>
      {errors.itrDocuments && <small className="error">{errors.itrDocuments}</small>}
    </div>

    <div className="form-group">
      <label className={`upload-item ${errors.bankStatements ? "input-error" : ""}`}>
        <img src={UploadIcon} alt="upload" />
        {formData.bankStatements?.name || "Drop 6 Month Bank Statements here"}
        <input
          type="file"
          hidden
          onChange={(e) => {
            handleFileChange("bankStatements", e.target.files[0]);
            setErrors((prev) => ({ ...prev, bankStatements: "" }));
          }}
        />
      </label>
      {errors.bankStatements && <small className="error">{errors.bankStatements}</small>}
    </div>

    <div className="form-group">
      <label className={`upload-item ${errors.sanctionLetters ? "input-error" : ""}`}>
        <img src={UploadIcon} alt="upload" />
        {formData.sanctionLetters?.name || "Drop Sanction Letters here"}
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
      <label className={`upload-item ${errors.futureProjections ? "input-error" : ""}`}>
        <img src={UploadIcon} alt="upload" />
        {formData.projections?.name || "Drop Upcoming 2-Year Projection here"}
        <input
          type="file"
          hidden
          onChange={(e) => {
            handleFileChange("futureProjections", e.target.files[0]);
            setErrors((prev) => ({ ...prev, futureProjections: "" }));
          }}
        />
      </label>
      {errors.futureProjections && <small className="error">{errors.futureProjections}</small>}
    </div>

  </div>
</div>

      </div>
    </div>
  );
};

export default UploadFiles;
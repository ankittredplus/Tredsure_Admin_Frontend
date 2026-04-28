import "./CreateVendor.css";
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import BusinessInformation from "@components/Vendor/CreateVendor/BusinessInformation";
import OwnershipDetails from "@components/Vendor/CreateVendor/OwnershipDetails";
import AuthorizedPersonInformation from "@components/Vendor/CreateVendor/AuthorizedPersonInformation";
import LegalCompliance from "@components/Vendor/CreateVendor/LegalCompliance";
import PrimaryAccountDetails from "@components/Vendor/CreateVendor/PrimaryAccountDetails";
import SecondaryAccountDetails from "@components/Vendor/CreateVendor/SecondaryAccountDetails";
import UploadFiles from "@components/Vendor/CreateVendor/UploadFiles";
import CoreFinancialsSummary from "@components/Vendor/CreateVendor/CoreFinancialsSummary";

const CreateVendor = () => {

  const { id } = useParams();
  const isEdit = Boolean(id);
  const [formData, setFormData] = useState({

    // BUSINESS INFORMATION
    businessLogo: "",
    businessName: "",
    businessType: "",
    industry: "",
    website: "",
    foundedOn: "",
    businessEmail: "",
    businessPhone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    score: "",
    product: "",
    business: "",

    // OWNERSHIP DETAILS
    ownerName: "",
    ownerDesignation: "",
    ownerContact: "",
    ownerAlternateContact: "",
    ownerResidentialProof: "",
    ownerEmail: "",
    ownerAddress: "",
    ownershipPhoto: null,
    ownerIdProof: null,

    // AUTHORIZED PERSON
    authorizedPersonName: "",
    authorizedDesignation: "",
    authorizedContact: "",
    authorizedAlternateContact: "",
    authorizedEmail: "",
    authorizedAddress: "",
    authorizedresidentialProof: "",
    authorizedPersonPhoto: null,
    authorizedIdProof: null,

    // LEGAL COMPLIANCE
    panNumber: "",
    gstNumber: "",
    cinNumber: "",
    tinNumber: "",
    dinNumber: "",
    udyamRegistrationNumber: "",

    // CORE FINANCIALS SUMMARY

    // Revenue
    revenue_FY24: "",
    revenue_FY23: "",
    revenue_FY22: "",
    // Net Worth & Profit
    netWorth: "",
    netProfit: "",
    // Receivables / Profitability / Market
    receivables: "",
    profitability: "",
    market: "",
    // Operating Cash Flow
    ocf_FY24: "",
    ocf_FY23: "",
    ocf_FY22: "",
    // Debt
    longDebt: "",
    shortDebt: "",
    grossDebt: "",

    // PRIMARY ACCOUNT
    primaryBankName: "",
    primaryAccountHolder: "",
    primaryAccountNumber: "",
    primaryIFSC: "",
    primaryBranch: "",

    // SECONDARY ACCOUNT
    secondaryBankName: "",
    secondaryAccountHolder: "",
    secondaryAccountNumber: "",
    secondaryIFSC: "",
    secondaryBranch: "",

    // FILE UPLOADS
    companyPhotos: null,
    // authorizedPersonPhoto: null,
    productCatalogues: null,
    certificateOfIncorporation: null,
    directorPanCards: null,
    shareholdingDetails: null,

    panCard: null,
    udyamCertificate: null,
    cinCertificate: null,
    passports: null,
    dinCertificate: null,
    gstCertificate: null,

    mouCertificates: null,
    cancelledCheques: null,
    businessLicenses: null,
    cibilScores: null,

    plStatements: [],
    balanceSheets: [],
    itrDocuments: [],
    bankStatements: [],
    sanctionLetters: null,
    futureProjections: null,

    // ADD THESE (FILE UPLOADS - NEW)

    businessAddressProof: null,
    adhaarCard: null,
    residentialProof: null,
    vendorSla: null,
    blankSignedCheques: null,
    directorNetWorthCertification: null,
    companyNetWorthCertification: null,
    tredSureScoreDocument: null,

  });
  const [errors, setErrors] = useState({});
  const requiredFields = [
    // BUSINESS INFORMATION
    "businessLogo",
    "businessName",
    "businessType",
    "industry",
    "website",
    "foundedOn",
    "businessEmail",
    "businessPhone",
    "address",
    "city",
    "state",
    "pincode",
    "score",
    "product",
    "business",

    // OWNERSHIP DETAILS
    "ownerName",
    "ownerDesignation",
    "ownerContact",
    "ownerAlternateContact",
    "ownerResidentialProof",
    "ownerEmail",
    "ownerAddress",
    "ownershipPhoto",
    "ownerIdProof",

    // AUTHORIZED PERSON
    "authorizedPersonName",
    "authorizedDesignation",
    "authorizedContact",
    "authorizedAlternateContact",
    "authorizedEmail",
    "authorizedAddress",
    "authorizedresidentialProof",
    "authorizedPersonPhoto",
    "authorizedIdProof",

    // LEGAL COMPLIANCE
    "panNumber",
    "gstNumber",
    "cinNumber",
    "tinNumber",
    "dinNumber",
    "udyamRegistrationNumber",

    // CORE FINANCIALS SUMMARY

    "revenue_FY24",
    "revenue_FY23",
    "revenue_FY22",
    "netWorth",
    "netProfit",
    "receivables",
    "profitability",
    "market",
    "ocf_FY24",
    "ocf_FY23",
    "ocf_FY22",
    "longDebt",
    "shortDebt",
    "grossDebt",

    // PRIMARY ACCOUNT
    "primaryBankName",
    "primaryAccountHolder",
    "primaryAccountNumber",
    "primaryIFSC",
    "primaryBranch",

    // SECONDARY ACCOUNT
    "secondaryBankName",
    "secondaryAccountHolder",
    "secondaryAccountNumber",
    "secondaryIFSC",
    "secondaryBranch",

    // FILE UPLOADS
    "companyPhotos",
    "authorizedPersonPhoto",
    "productCatalogues",
    "certificateOfIncorporation",
    "directorPanCards",
    "shareholdingDetails",

    "panCard",
    "udyamCertificate",
    "cinCertificate",
    "businessAddressProof",
    "passports",
    "dinCertificate",
    "gstCertificate",

    "mouCertificates",
    "cancelledCheques",
    "businessLicenses",
    "cibilScores",

    "plStatements",
    "balanceSheets",
    "itrDocuments",
    "bankStatements",
    "sanctionLetters",
    "futureProjections",

    "businessAddressProof",
    "adhaarCard",
    "residentialProof",
    "vendorSla",
    "blankSignedCheques",
    "directorNetWorthCertification",
    "companyNetWorthCertification",
    "tredSureScoreDocument",
  ];
  const validateForm = () => {
    let newErrors = {};

    requiredFields.forEach((field) => {
      if (
        formData[field] === null ||
        formData[field] === "" ||
        (Array.isArray(formData[field]) && formData[field].length === 0)
      ) {
        newErrors[field] = "This field is Required";
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleCreate = () => {
    const isValid = validateForm();
    if (!isValid) return;
  };
  useEffect(() => {
    if (isEdit) {
      fetch(`/api/vendors/${id}`)
        .then(res => res.json())
        .then(data => {
          setFormData(data);
        });
    }
  }, [id, isEdit]);
  return (
    <div className="create-vendor-container">
      <div className="form-grid">

        <BusinessInformation
          formData={formData}
          setFormData={setFormData}
          errors={errors}
          setErrors={setErrors}
        />

        <OwnershipDetails
          formData={formData}
          setFormData={setFormData}
          errors={errors}
          setErrors={setErrors}
        />

        <AuthorizedPersonInformation
          formData={formData}
          setFormData={setFormData}
          errors={errors}
          setErrors={setErrors}
        />

        <LegalCompliance
          formData={formData}
          setFormData={setFormData}
          errors={errors}
          setErrors={setErrors}
        />

        <CoreFinancialsSummary
          formData={formData}
          setFormData={setFormData}
          errors={errors}
          setErrors={setErrors}
        />

        <PrimaryAccountDetails
          formData={formData}
          setFormData={setFormData}
          errors={errors}
          setErrors={setErrors}
        />

        <SecondaryAccountDetails
          formData={formData}
          setFormData={setFormData}
          errors={errors}
          setErrors={setErrors}
        />

        <div className="upload-full">
          <UploadFiles
            formData={formData}
            setFormData={setFormData}
            errors={errors}
            setErrors={setErrors}
          />
        </div>

        <div className="button-row">
          <button className="cancel-btn">Cancel</button>
          <button className="submit-btn" onClick={handleCreate}>
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateVendor;
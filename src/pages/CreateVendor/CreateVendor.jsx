import "./CreateVendor.css";

import BusinessInformation from "../../components/Vendor/CreateVendor/BusinessInformation";
import OwnershipDetails from "../../components/Vendor/CreateVendor/OwnershipDetails";
import AuthorizedPersonInformation from "../../components/Vendor/CreateVendor/AuthorizedPersonInformation";
import LegalCompliance from "../../components/Vendor/CreateVendor/LegalCompliance";
import PrimaryAccountDetails from "../../components/Vendor/CreateVendor/PrimaryAccountDetails";
import SecondaryAccountDetails from "../../components/Vendor/CreateVendor/SecondaryAccountDetails";
import UploadFiles from "../../components/Vendor/CreateVendor/UploadFiles";

const CreateVendor = () => {
  return (
    <div className="create-vendor-container">
      <div className="form-grid">

        <BusinessInformation />
        <OwnershipDetails />

        <AuthorizedPersonInformation />
        <LegalCompliance />

        <PrimaryAccountDetails />
        <SecondaryAccountDetails />

        <div className="upload-full">
          <UploadFiles />
        </div>

        <div className="button-row">
  <button className="cancel-btn">Cancel</button>
  <button className="submit-btn">Submit</button>
</div>
      </div>
    </div>
  );
};

export default CreateVendor;
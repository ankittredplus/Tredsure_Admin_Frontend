import React, { useState } from "react";
import BusinessInformation from "../../../components/Vendor/CreateVendor/BusinessInformation";
const CreateDeal = () => {
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});

  return (
    <div className="create-deal-page">

      {/* Component 1 */}
      <BusinessInformation
        formData={formData}
        setFormData={setFormData}
        errors={errors}
        setErrors={setErrors}
      />

      {/* Component 2 (duplicate for now) */}
      <BusinessInformation
        formData={formData}
        setFormData={setFormData}
        errors={errors}
        setErrors={setErrors}
      />

    </div>
  );
};

export default CreateDeal;
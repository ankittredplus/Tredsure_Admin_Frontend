import React, { useState, useEffect } from "react";
import "./CreateDeal.css";
import DealInputParameters from "../../../components/Deals/CreateDeals/DealInputParameters";
import CalculatedDealOutputs from "../../../components/Deals/CreateDeals/CalculatedDealOutputs";
import RiskMitigationFactors from "../../../components/Deals/CreateDeals/RiskMitigationFactors";
import { calculateDeal } from "@/utils/dealCalculator";

const CreateDeal = () => {
  const [formData, setFormData] = useState({
    vendor: "",
    dealStartDate: "",
    dealAmount: "",
    netYield: "",
    grossYield: "",
    referredYield: "",
    dealDays: "",
    invoiceNo: "",
    invoiceIssuedBy: "",
    invoiceFile: null,
    repaymentDate: "",
    grossAmount: "",
    netAmount: "",
    platformFees: "",
    platformFeesWithoutReferrals: "",
    referralCommission: "",
    vendorPayable: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};

    if (!formData.vendor) newErrors.vendor = "This Field is Required";
    const today = new Date().toISOString().split("T")[0];
    if (formData.dealStartDate && formData.dealStartDate < today) {
      newErrors.dealStartDate = "Date must be today or future";
    }
    if (!formData.dealStartDate) newErrors.dealStartDate = "This Field is Required";
    if (!formData.invoiceFile) newErrors.invoiceFile = "This Field is Required";
    if (!formData.dealAmount) {
      newErrors.dealAmount = "This Field is Required";
    } else if (Number(formData.dealAmount) < 300000) {
      newErrors.dealAmount = "Minimum amount should be 3,00,000";
    }
    if (!formData.netYield) newErrors.netYield = "This Field is Required";
    if (!formData.grossYield) newErrors.grossYield = "This Field is Required";
    if (!formData.referredYield) newErrors.referredYield = "This Field is Required";
    if (!formData.dealDays) newErrors.dealDays = "This Field is Required";
    if (!formData.invoiceNo) newErrors.invoiceNo = "This Field is Required";
    if (!formData.invoiceIssuedBy) newErrors.invoiceIssuedBy = "This Field is Required";
    if (!formData.repaymentDate) newErrors.repaymentDate = "This Field is Required";
    if (!formData.grossAmount) newErrors.grossAmount = "This Field is Required";
    if (!formData.netAmount) newErrors.netAmount = "This Field is Required";
    if (!formData.platformFees) newErrors.platformFees = "This Field is Required";
    if (!formData.platformFeesWithoutReferrals) newErrors.platformFeesWithoutReferrals = "This Field is Required";
    if (!formData.referralCommission) newErrors.referralCommission = "This Field is Required";
    if (!formData.vendorPayable) newErrors.vendorPayable = "This Field is Required";
    if (
      formData.netYield &&
      formData.grossYield &&
      Number(formData.grossYield) <= Number(formData.netYield)
    ) {
      newErrors.grossYield = "Enter Gross Yield greater than Net Yield";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    const isValid = validate();

    if (!isValid) return;

    console.log("Form Data:", formData);
  };

  const isFutureDeal = () => {
    if (!formData.dealStartDate) return false;

    const today = new Date();
    const selected = new Date(formData.dealStartDate);

    // remove time part for accurate comparison
    today.setHours(0, 0, 0, 0);
    selected.setHours(0, 0, 0, 0);

    return selected > today;
  };

  useEffect(() => {
    const calculated = calculateDeal(formData);

    if (Object.keys(calculated).length === 0) return;

    setFormData((prev) => ({
      ...prev,
      ...calculated,
    }));
  }, [
    formData.dealAmount,
    formData.netYield,
    formData.grossYield,
    formData.referredYield,
    formData.dealDays,
    formData.dealStartDate,
  ]);
  return (
    <div className="create-deal-page">
      
      <DealInputParameters
        formData={formData}
        setFormData={setFormData}
        errors={errors}
        setErrors={setErrors}
      />

      <CalculatedDealOutputs
        formData={formData}
        setFormData={setFormData}
        errors={errors}
        setErrors={setErrors}
      />
      <RiskMitigationFactors />

      <div className="button-row">
        <button onClick={handleSubmit} className="submit-btn">
          {isFutureDeal() ? "Schedule Now" : "Submit Deal"}
        </button>
        <button className="cancel-btn">Cancel</button>
      </div>

    </div>
  );
};

export default CreateDeal;
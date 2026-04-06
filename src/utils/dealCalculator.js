export const calculateDeal = (formData) => {
  if (!formData.dealAmount || !formData.dealDays) return {};

  const dealAmount = Number(formData.dealAmount);
  const netYield = Number(formData.netYield || 0);
  const grossYield = Number(formData.grossYield || 0);
  const referredYield = Number(formData.referredYield || 0);
  const dealDays = Number(formData.dealDays);

//   ------grossAmount---------
  const oneDayGross = grossYield / 365;
  const totalGross = oneDayGross * dealDays;
  const grossAmount = Number(((dealAmount * totalGross) / 100).toFixed(2));


// -------------NetAmount----------------

  // tredYield = grossYield - netYield - referredYield
  const tredYield = grossYield - netYield - referredYield;
  const tredDeduction = (tredYield / 365) * dealDays;
  const referredDeduction = (referredYield / 365) * dealDays;
  const netPercent = totalGross - tredDeduction - referredDeduction;
  const netAmount = Number(((dealAmount * netPercent) / 100).toFixed(2));
  

// --------------PlatformFees-----------------
  const platformPercent = totalGross - netPercent - referredDeduction;
  const platformFees = Number(((dealAmount * platformPercent) / 100).toFixed(2));


// --------------platformFees Without Referrals---------
  const platformPercentWithoutReferrals = totalGross - netPercent;
  const platformFeesWithoutReferrals = Number(((dealAmount * platformPercentWithoutReferrals) / 100).toFixed(2));


// ---------------referralCommission---------------
 const referralCommission = Number(((dealAmount * referredDeduction)/100).toFixed(2));


// ---------------------vendorPayable----------------
  const vendorPayable = Number((netAmount + referralCommission + platformFees + dealAmount).toFixed(2));

  let repaymentDate = "";
  if (formData.dealStartDate) {
    const d = new Date(formData.dealStartDate);
    d.setDate(d.getDate() + dealDays);
    repaymentDate = d.toISOString().split("T")[0];
  }

  return {
    grossAmount,
    netAmount,
    platformFees,
    platformFeesWithoutReferrals,
    referralCommission,
    vendorPayable,
    repaymentDate,
  };
};
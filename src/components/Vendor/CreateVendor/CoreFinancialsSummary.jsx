import React from "react";
import "./LegalCompliance.css"; // ✅ reuse same CSS
import CoreFinanacialIcon from "../../../assets/images/corefinancial.png";

const CoreFinancialsSummary = ({ formData, setFormData, errors }) => {
  const handleChange = (key, value) => {
    setFormData({
      ...formData,
      [key]: value,
    });
  };

  return (
    <div className="vendor-form-card">
      <h3 className="vendor-form-title">Core Financials Summary</h3>

      <div className="vendor-form-grid">

        {/* Last 3 Years Revenue */}
        <div className="form-group full">
          <label>Last 3 Years Revenue <span className="required">*</span></label>

          <div className="vendor-form-grid revenue-row">

            {["FY24", "FY23", "FY22"].map((fy) => (
              <div className="form-group" key={fy}>
                <div className="input-with-icon fy-input">
                  <img src={CoreFinanacialIcon} alt="icon" />
                            
                  <span className="fy-label">{fy}:</span>
                            
                  <input
                    type="text"
                    placeholder="Enter value"
                    value={formData[`revenue_${fy}`] || ""}
                    onChange={(e) =>
                      handleChange(`revenue_${fy}`, e.target.value)
                    }
                  />
                </div>
              </div>
            ))}

          </div>
        </div>

        {/* Net Worth + Profit */}
        <div className="form-group">
          <label>Net Worth (Total Equity) <span className="required">*</span></label>
          <div className="input-with-icon">
            <img src={CoreFinanacialIcon} alt="icon" />
            <input
              type="text"
              placeholder="Enter Net Worth"
              value={formData.netWorth || ""}
              onChange={(e) => handleChange("netWorth", e.target.value)}
            />
          </div>
        </div>

        <div className="form-group">
          <label>Latest FY Net Profit <span className="required">*</span></label>
          <div className="input-with-icon">
            <img src={CoreFinanacialIcon} alt="icon" />
            <input
              type="text"
              placeholder="Enter Net Profit"
              value={formData.netProfit || ""}
              onChange={(e) => handleChange("netProfit", e.target.value)}
            />
          </div>
        </div>

        {/* Receivables + Profitability + Market */}
        <div className="form-group">
          <label>Account Receivables Amt(FY) <span className="required">*</span></label>
          <div className="input-with-icon">
            <img src={CoreFinanacialIcon} alt="icon" />
            <input
              type="text"
              placeholder="Enter Receivables"
              value={formData.receivables || ""}
              onChange={(e) => handleChange("receivables", e.target.value)}
            />
          </div>
        </div>

        <div className="form-group">
          <label>Profitability <span className="required">*</span></label>
          <div className="input-with-icon">
            <img src={CoreFinanacialIcon} alt="icon" />
            <input
              type="text"
              placeholder="Positive / Negative"
              value={formData.profitability || ""}
              onChange={(e) => handleChange("profitability", e.target.value)}
            />
          </div>
        </div>

        <div className="form-group">
          <label>Market Condition <span className="required">*</span></label>
          <div className="input-with-icon">
            <img src={CoreFinanacialIcon} alt="icon" />
            <input
              type="text"
              placeholder="Positive / Negative"
              value={formData.market || ""}
              onChange={(e) => handleChange("market", e.target.value)}
            />
          </div>
        </div>

        {/* Operating Cash Flow */}
        <div className="form-group full">
          <label>Operating Cash Flow (OCF) <span className="required">*</span></label>

          <div className="vendor-form-grid revenue-row">
            {["FY24", "FY23", "FY22"].map((fy) => (
              <div className="form-group" key={fy}>
                <div className="input-with-icon fy-input">
                  <img src={CoreFinanacialIcon} alt="icon" />
                            
                  <span className="fy-label">{fy}:</span>
                            
                  <input
                    type="text"
                    placeholder="Enter value"
                    value={formData[`revenue_${fy}`] || ""}
                    onChange={(e) =>
                      handleChange(`revenue_${fy}`, e.target.value)
                    }
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Total Debt */}
        <div className="form-group full">
          <label>Total Debt(FY) <span className="required">*</span></label>

          <div className="vendor-form-grid revenue-row">
            {[
              { key: "longDebt", label: "Long-Term Debt" },
              { key: "shortDebt", label: "Short-Term Debt" },
              { key: "grossDebt", label: "Gross Debt" },
            ].map((item) => (
              <div className="form-group" key={item.key}>
                <label>{item.label}</label>
                <div className="input-with-icon">
                  <img src={CoreFinanacialIcon} alt="icon" />
                  <input
                    type="text"
                    placeholder="Enter value"
                    value={formData[item.key] || ""}
                    onChange={(e) =>
                      handleChange(item.key, e.target.value)
                    }
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default CoreFinancialsSummary;
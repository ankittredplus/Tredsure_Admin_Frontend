import React from "react";
import "../deal.css"; 

const RiskMitigationFactors = () => {
  return (
    <div className="vendor-form-card risk-card">
      <h3 className="vendor-form-title risk-title">
        Risk Mitigation Factors
      </h3>

      <div className="risk-container">

        {/* Item 1 */}
        <div className="risk-item">
          <h4 className="risk-heading">
            Security Cheques (100% Exposure Coverage)
          </h4>
          <p className="risk-text">
            The vendor provides undated, blank security cheques covering 100% of the sanctioned
            limit, which serve as collateral to be invoked in the event of payment delays or defaults.
          </p>
        </div>

        {/* Item 2 */}
        <div className="risk-item">
          <h4 className="risk-heading">
            Payment Routing via TredSure Escrow
          </h4>
          <p className="risk-text">
            Under this escrow arrangement, the enterprise remits the invoice amount directly to a
            designated escrow account managed by TredSure, ensuring secure and controlled
            disbursement to the Investors.
          </p>
        </div>

        {/* Item 3 */}
        <div className="risk-item">
          <h4 className="risk-heading">
            Multi-Channel Invoice Authentication
          </h4>
          <p className="risk-text">
            Invoice authenticity is verified through direct ERP integration, official email confirmation
            from the enterprise, or other approved verification protocols to prevent fraudulent billing.
          </p>
        </div>

        {/* Item 4 */}
        <div className="risk-item">
          <h4 className="risk-heading">
            Executed Memorandum of Understanding (MOU)
          </h4>
          <p className="risk-text">
            A formal MOU of Cooperation has been executed between the enterprise and TredSure to
            define the operational framework and collaborative obligations of both parties
          </p>
        </div>

      </div>
    </div>
  );
};

export default RiskMitigationFactors;
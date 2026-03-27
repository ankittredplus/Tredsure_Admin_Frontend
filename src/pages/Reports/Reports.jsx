import "./Reports.css";
import FileIcon from "../../assets/images/file.png";

const reports = [
  "Investors Onboarding Report",
  "Investors' Potential Report",
  "Vendor Onboarding Report",
  "Vendor Defaulter Report",
  "Deal Creation Report",
  "Deal Completion Report",
  "Repayment Report",
  "Early Repayment Report",
  "Revenue & Commission Reports",
  "Vendor TDS Report",
  "Investor TDS Report",
  "Tred+ TDS Report",
  "Application Churn Report",
  "Expenditure Report",
  "Break Even Analysis",
  "Repayment Opportunity Tracker",
  "Investment Concentration Report",
];

const Reports = () => {
  return (
    <div className="reports-container">
      <div className="reports-grid">
        {reports.map((item, index) => (
          <div key={index} className="report-card">
            <img src={FileIcon} alt="file" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reports;
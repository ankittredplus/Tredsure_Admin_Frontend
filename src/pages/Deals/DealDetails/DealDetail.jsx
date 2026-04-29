import "@pages/Investor/Shared/InvestorDetails/InvestorDetails.css";
import "./DealDetails.css";
import { useState } from "react";
import { useNavigate, useLocation, useParams } from "react-router-dom";

const DealDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const investorsData = [
    {
      srNo: "01",
      date: "03/11/2025",
      name: "Dinjan Infotech Private Limited",
      days: 85,
      invested: "₹10,12,052.56",
      repayment: "₹10,45,000.00",
      platformFees: "₹12,000.00",
      tds: "₹5,000.00",
      referral: "₹8,000.00",
      status: "Success",
      typeOfUser: "Individual",
    },
    {
      srNo: "02",
      date: "05/11/2025",
      name: "Aarav Industries",
      days: 60,
      invested: "₹5,50,000.00",
      repayment: "₹5,80,000.00",
      platformFees: "₹6,000.00",
      tds: "₹3,000.00",
      referral: "₹4,500.00",
      status: "Success",
      typeOfUser: "Individual",
    },
    {
      srNo: "03",
      date: "06/11/2025",
      name: "Zenith Solutions Ltd",
      days: 45,
      invested: "₹8,20,000.00",
      repayment: "₹8,60,000.00",
      platformFees: "₹9,000.00",
      tds: "₹4,200.00",
      referral: "₹6,000.00",
      status: "Success",
      typeOfUser: "Individual",
    },
    {
      srNo: "04",
      date: "07/11/2025",
      name: "NextGen Tech",
      days: 30,
      invested: "₹3,75,000.00",
      repayment: "₹3,95,000.00",
      platformFees: "₹4,000.00",
      tds: "₹2,000.00",
      referral: "₹3,000.00",
      status: "Success",
      typeOfUser: "Individual",
    },
    {
      srNo: "05",
      date: "08/11/2025",
      name: "Bluechip Enterprises",
      days: 90,
      invested: "₹12,00,000.00",
      repayment: "₹12,80,000.00",
      platformFees: "₹15,000.00",
      tds: "₹6,000.00",
      referral: "₹10,000.00",
      status: "Success",
      typeOfUser: "Individual",
    },
    {
      srNo: "06",
      date: "09/11/2025",
      name: "GreenField Pvt Ltd",
      days: 75,
      invested: "₹6,90,000.00",
      repayment: "₹7,30,000.00",
      platformFees: "₹7,500.00",
      tds: "₹3,800.00",
      referral: "₹5,500.00",
      status: "Success",
      typeOfUser: "Individual",
    },
    {
      srNo: "07",
      date: "10/11/2025",
      name: "Skyline Infra",
      days: 50,
      invested: "₹4,80,000.00",
      repayment: "₹5,10,000.00",
      platformFees: "₹5,000.00",
      tds: "₹2,500.00",
      referral: "₹3,800.00",
      status: "Success",
      typeOfUser: "Individual",
    },
    {
      srNo: "08",
      date: "11/11/2025",
      name: "Vertex Labs",
      days: 65,
      invested: "₹9,10,000.00",
      repayment: "₹9,60,000.00",
      platformFees: "₹10,000.00",
      tds: "₹4,800.00",
      referral: "₹7,200.00",
      status: "Success",
      typeOfUser: "Individual",
    },
    {
      srNo: "09",
      date: "12/11/2025",
      name: "Quantum Systems",
      days: 40,
      invested: "₹2,95,000.00",
      repayment: "₹3,15,000.00",
      platformFees: "₹3,200.00",
      tds: "₹1,800.00",
      referral: "₹2,400.00",
      status: "Success",
      typeOfUser: "Individual",
    },
    {
      srNo: "10",
      date: "13/11/2025",
      name: "Alpha Fintech",
      days: 55,
      invested: "₹7,50,000.00",
      repayment: "₹7,95,000.00",
      platformFees: "₹8,000.00",
      tds: "₹3,900.00",
      referral: "₹6,200.00",
      status: "Success",
      typeOfUser: "Individual",
    },
    {
      srNo: "11",
      date: "14/11/2025",
      name: "Nova Enterprises",
      days: 70,
      invested: "₹6,20,000.00",
      repayment: "₹6,70,000.00",
      platformFees: "₹7,200.00",
      tds: "₹3,400.00",
      referral: "₹5,300.00",
      status: "Success",
      typeOfUser: "Individual",
    },
    {
      srNo: "12",
      date: "15/11/2025",
      name: "Sigma Traders",
      days: 35,
      invested: "₹3,10,000.00",
      repayment: "₹3,30,000.00",
      platformFees: "₹3,500.00",
      tds: "₹1,700.00",
      referral: "₹2,600.00",
      status: "Success",
      typeOfUser: "Individual",
    },
    {
      srNo: "13",
      date: "16/11/2025",
      name: "Orion Tech",
      days: 80,
      invested: "₹11,50,000.00",
      repayment: "₹12,10,000.00",
      platformFees: "₹13,000.00",
      tds: "₹5,500.00",
      referral: "₹9,000.00",
      status: "Success",
      typeOfUser: "Individual",
    },
    {
      srNo: "14",
      date: "17/11/2025",
      name: "Delta Corp",
      days: 25,
      invested: "₹2,20,000.00",
      repayment: "₹2,35,000.00",
      platformFees: "₹2,500.00",
      tds: "₹1,200.00",
      referral: "₹1,800.00",
      status: "Success",
      typeOfUser: "Individual",
    },
    {
      srNo: "15",
      date: "18/11/2025",
      name: "Phoenix Group",
      days: 95,
      invested: "₹13,00,000.00",
      repayment: "₹13,90,000.00",
      platformFees: "₹16,000.00",
      tds: "₹6,500.00",
      referral: "₹11,000.00",
      status: "Success",
      typeOfUser: "Individual",
    },
  ];
  let dealData = location.state?.deal;
  if (!dealData) {
    let dealData = location.state?.deal;

    if (!dealData) {
      dealData = {
        id,
        name: "Deal " + id,
      };
    }
  }

  const [showInvestors, setShowInvestors] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(15);
  const totalItems = investorsData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const currentData = investorsData.slice(startIndex, endIndex);

  return (
    <div className="investor-details-page">

      {/* Profile Card */}
      <div className="profile-card">
        <div className="profile-left">
          <img
            src="https://i.pravatar.cc/80"
            className="profile-img"
            alt="deal"
          />
          <div>
            <h2 className="profile-name">
              {dealData ? dealData.name : "No Deal Selected"}
            </h2>

            <p className="user-type" style={{ color: "#FACC15" }}>
              Assured vendor
            </p>
            <p><span className="label">Deal Start Date</span> 12/09/2025</p>
            <p><span className="label">Repayment Days</span> 21/09/2025</p>
          </div>
        </div>

        <div className="profile-actions" id="deal-detail-actions">
          <button
            className="btn-primary"
          // onClick={() => navigate("/deals/listing")}
          >
            Download Invoice
          </button>
        </div>
      </div>

      {/* Summary Section */}
      <div className="master-summary">
        <div className="summary-box">
          <p className="summary-title">Deal Amount</p>
          <h2>₹ 89,50,000</h2>
        </div>

        <div className="summary-box">
          <p className="summary-title">Sold Amount</p>
          <h2>₹ 25,00,000</h2>
        </div>

        <div className="summary-box">
          <p className="summary-title">UnSold Amount</p>
          <h2>₹ 1,00,000</h2>
        </div>
      </div>

      <div className="details-wrapper open">
        <div className="details-grid">

          <div className="info-card">
            <h3 className="card-title">More Details about Deal</h3>
            <p><span className="label">Exp. Gross Yield (%)</span> 14%</p>
            <p><span className="label">Exp. Net Yield (%)</span> 10%</p>
            <p><span className="label">Referral Yield (%)</span> 2%</p>
            <p><span className="label">Platform Fee (%)</span> 2%</p>
            <p><span className="label">Deal Tenure</span> 90 days</p>
          </div>

          <div className="info-card">
            <h3 className="card-title">Live Financial Metrics</h3>
            <p><span className="label">Exp. Gross Amount </span> ₹21,73,972.60</p>
            <p><span className="label">Exp. Net Amount </span> ₹21,73,972.60</p>
            <p><span className="label">Exp. Platform Fees </span> ₹21,73,972.60</p>
            <p><span className="label">Exp. Referral Commission </span> ₹21,73,972.60</p>
            <p><span className="label">Exp. Payable Amount by Vendor </span> ₹21,73,972.60</p>
          </div>

        </div>
      </div>

      {/* Deal Details Section */}
      <div
        className="section-header"
        onClick={() => setShowInvestors((prev) => !prev)}
        style={{ cursor: "pointer" }}
      >
        <span className="section-title" style={{ color: "#ffffff" }}>List of Investor</span>
        <span className="section-icon">⌃</span>
      </div>

      {showInvestors && (
        <div className="page-wrapper">
          <div className="vendor-table-container">
            <div className="page-wrapper">
              <div className="si-table-scroll-outer">
                <div className="si-table-card">
                  <table>
                    <thead>
                      <tr className="th-row">
                        <th>Sr no.</th>
                        <th>Date of Invested</th>
                        <th>Investor Name</th>
                        <th>Invested Days</th>
                        <th>Invested Amt.</th>
                        <th>Repayment Amt.</th>
                        <th>Platform Fees</th>
                        <th>TDS Amt.</th>
                        <th>Ref. Commission</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentData.map((item, i) => (
                        <tr key={i}>
                          <td>{item.srNo}</td>
                          <td>{item.date}</td>

                          <td className="investor-link">
                            {item.name}
                          </td>

                          <td>{item.days}</td>
                          <td>{item.invested}</td>
                          <td>{item.repayment}</td>
                          <td>{item.platformFees}</td>
                          <td>{item.tds}</td>
                          <td>{item.referral}</td>

                          <td style={{ color: "#22c55e", fontWeight: "500" }}>
                            {item.status}
                          </td>

                          <td className="action-cell">
                            <span
                              className="view-icon"
                              style={{ cursor: "pointer" }}
                              onClick={() =>
                                navigate(
                                  `/investor/details/${item.typeOfUser.toLowerCase()}`,
                                  {
                                    state: { mode: "view", investor: item }
                                  }
                                )
                              }
                            >
                              👁
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="si-pagination">
                {/* LEFT SIDE WRAPPER */}
                <div className="si-pagination-left">
                  <div className="pagination-controls">

                    <button
                      className="page-btn"
                      onClick={() => setCurrentPage(1)}
                    >
                      «
                    </button>

                    <button
                      className="page-btn"
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    >
                      ‹
                    </button>

                    <span className="page-number active">{currentPage}</span>

                    <button
                      className="page-btn"
                      onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}

                    >
                      ›
                    </button>

                    <button
                      className="page-btn"
                      onClick={() => setCurrentPage(totalPages)}
                    >
                      »
                    </button>

                  </div>
                  <div className="items-per-page">
                    <select
                      value={itemsPerPage}
                      onChange={(e) => {
                        setItemsPerPage(Number(e.target.value));
                        setCurrentPage(1);
                      }}
                    >
                      <option value={15}>15</option>
                      <option value={20}>20</option>
                      <option value={30}>30</option>
                      <option value={40}>40</option>
                      <option value={50}>50</option>
                    </select>
                    <span>Items Per Page</span>
                  </div>
                </div>

                {/* RIGHT SIDE WRAPPER */}
                <div className="page-counter">
                  {endIndex}/{totalItems}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default DealDetails;
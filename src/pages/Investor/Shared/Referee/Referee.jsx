import "../ReferralListing/ReferralListing.css";
import { useState } from "react";
import { useLocation } from "react-router-dom";

const Referee = () => {
  const location = useLocation();
  const refereeData = location.state?.referee || location.state;
  if (!refereeData) {
    return <div>No Data Found</div>;
  }
  const dealsData = Array.from({ length: 15 }, (_, i) => ({
    id: (i + 1).toString().padStart(2, "0"),
    dealDate: `${(i + 1).toString().padStart(2, "0")}/03/2025`,
    dealName: [
      "Skyline Residency",
      "Green Valley Phase",
      "Ocean View Towers",
      "Sunrise Business Park",
      "Elite Enclave",
      "Golden Heights",
      "Urban Square",
      "Silver Oak Villas",
      "Blue Horizon",
      "Palm Residency",
      "Crystal Plaza",
      "Lakeview Apartments",
      "Grand Estate",
      "City Center Mall",
      "Harmony Homes",
    ][i],
    investment: `₹${(Math.random() * 5 + 1).toFixed(2)} Cr`,
    earnings: `₹${(Math.random() * 2).toFixed(2)} L`,
    refereeTds: `₹${(Math.random() * 0.2).toFixed(2)} L`,
    tdsAmount: `₹${(Math.random() * 0.2).toFixed(2)} L`,
    referrerTds: `₹${(Math.random() * 0.1).toFixed(2)} L`,
  }));
const [itemsPerPage, setItemsPerPage] = useState(10);
const [currentPage, setCurrentPage] = useState(1);
const totalItems = dealsData.length;
const totalPages = Math.ceil(totalItems / itemsPerPage);

const startIndex = (currentPage - 1) * itemsPerPage;

const paginatedData = dealsData.slice(
  startIndex,
  startIndex + itemsPerPage
);
  return (
    <div className="referral-listing-page">
      <div className="referral-table-card">
        <table>
          <thead>
            <tr>
              <th>Sr. No.</th>
              <th>Deal Date</th>
              <th>Deal Name</th>
              <th>Deal Investment</th>
              <th>Referee Earnings</th>
              <th>Referee TDS</th>
              <th>TDS Amount</th>
              <th>Referrer TDS</th>
            </tr>
          </thead>

          <tbody>
            {paginatedData.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.dealDate}</td>
                <td>{item.dealName}</td>
                <td>{item.investment}</td>
                <td>{item.earnings}</td>
                <td>{item.refereeTds}</td>
                <td>{item.tdsAmount}</td>
                <td>{item.referrerTds}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="pagination">
  <div className="pagination-left">

    <button
      className="page-btn"
      onClick={() => setCurrentPage(1)}
      disabled={currentPage === 1}
    >
      ««
    </button>

    <button
      className="page-btn"
      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
      disabled={currentPage === 1}
    >
      «
    </button>

    {[...Array(totalPages)].map((_, i) => (
      <button
        key={i}
        className={`page-number ${currentPage === i + 1 ? "active" : ""}`}
        onClick={() => setCurrentPage(i + 1)}
      >
        {i + 1}
      </button>
    ))}

    <button
      className="page-btn"
      onClick={() =>
        setCurrentPage((p) => Math.min(totalPages, p + 1))
      }
      disabled={currentPage === totalPages}
    >
      »
    </button>

    <button
      className="page-btn"
      onClick={() => setCurrentPage(totalPages)}
      disabled={currentPage === totalPages}
    >
      »»
    </button>

    <select
      className="page-select"
      value={itemsPerPage}
      onChange={(e) => {
        setItemsPerPage(Number(e.target.value));
        setCurrentPage(1);
      }}
    >
      <option value={5}>5</option>
      <option value={10}>10</option>
      <option value={20}>20</option>
      <option value={50}>50</option>
      <option value={100}>100</option>
    </select>

    <span className="items-label">Items Per Page</span>
  </div>

  <div className="pagination-right">
    {Math.min(currentPage * itemsPerPage, totalItems)}/{totalItems}
  </div>
</div>
      </div>
    </div>
  );
};

export default Referee;
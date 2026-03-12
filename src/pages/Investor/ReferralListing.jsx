import "./ReferralListing.css";
import { useState } from "react";
const ReferralListing = () => {
  const data = Array.from({ length: 20 }, (_, i) => ({
    id: (i + 1).toString().padStart(2, "0"),
    date: "03/11/2025",
    name: [
      "Susanta Sarkar",
      "Swathi Devi Kanithai",
      "Aarav Sharma",
      "Aditi Iyer",
      "Vihaan Reddy",
      "Ananya Chatterjee",
      "Arjun Malhotra",
      "Priya Deshmukh",
      "Saanvi Kulkarni",
      "Rohan Singh",
    ][i % 10],
    investment: "₹5,00,00,000.56",
    earnings: "₹3,68,630.66",
    tds: "₹40,958.90",
    referrerEarnings: "₹53,424.66",
    referrerTds: "₹1,068.49",
  }));
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(250);
  const totalItems = data.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = data.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="referral-listing-page">
      <div className="referral-table-card">
        <table>
          <thead>
            <tr>
              <th>Sr no.</th>
              <th>Date of Joining</th>
              <th>Referee name</th>
<th>
  <div className="th-with-info">
    Referee Investment
    <span className="info-wrapper">
      <span className="info-icon">i</span>
      <span className="tooltip-box">
        The new person who signs up/applies after being referred
        (e.g. , the friend joining an app).
      </span>
    </span>
  </div>
</th>
              <th>Referee Earnings</th>
              <th>Referee TDS</th>
<th>
  <div className="th-with-info">
    Referrer Earnings
    <span className="info-wrapper">
      <span className="info-icon">i</span>
      <span className="tooltip-box">
        The existing user who sends the referral.
      </span>
    </span>
  </div>
</th>              <th>Referrer TDS</th>
            </tr>
          </thead>

          <tbody>
            {paginatedData.map((row) => (
              <tr key={row.id}>
                <td>{row.id}</td>
                <td>{row.date}</td>
                <td>{row.name}</td>
                <td>{row.investment}</td>
                <td>{row.earnings}</td>
                <td>{row.tds}</td>
                <td>{row.referrerEarnings}</td>
                <td>{row.referrerTds}</td>
              </tr>
            ))}
          </tbody>
        </table>      
      </div>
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
      onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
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
      <option value={250}>250</option>
      <option value={500}>500</option>
      <option value={1000}>1000</option>
    </select>

    <span className="items-label">Items Per Page</span>
  </div>

  <div className="pagination-right">
    {Math.min(currentPage * itemsPerPage, totalItems)}/{totalItems}
  </div>
</div>

    </div>
  );
};

export default ReferralListing;

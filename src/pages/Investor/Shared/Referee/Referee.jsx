import "../ReferralListing/ReferralListing.css";
import { useState } from "react";
import { useLocation } from "react-router-dom";

const Referee = () => {
  const location = useLocation();
  const refereeData = location.state?.referee || location.state;
  if (!refereeData) {
    return <div>No Data Found</div>;
  }
  const referee = Array.from({ length: 15 }, (_, i) => ({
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
  const [filteredreferee] = useState(referee);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(15);

  const totalItems = filteredreferee.length;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const paginatedreferee = filteredreferee.slice(startIndex, endIndex);

  return (
    <div className="referral-listing-page">
      <div className="page-wrapper">
        <div className="vendor-table-container">
          <div className="page-wrapper">
            <div className="si-table-scroll-outer">
              <div className="si-table-card">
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
                    {paginatedreferee.map((item) => (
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
              </div>
            </div>
            <div className="si-pagination">
              {/* LEFT SIDE WRAPPER */}
              <div className="si-pagination-left">
                <div className="pagination-controls">
                  <button className="page-btn">«</button>
                  <button
                    className="page-btn"
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  >
                    ‹
                  </button>
                  <span className="page-number active">{currentPage}</span>
                  <button
                    className="page-btn"
                    onClick={() =>
                      setCurrentPage((p) => (endIndex < totalItems ? p + 1 : p))
                    }
                  >
                    ›
                  </button>
                  <button className="page-btn">»</button>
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
    </div>
  );
};

export default Referee;
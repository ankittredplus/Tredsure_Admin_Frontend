import "../Shared/ReferralListing/ReferralListing.css";
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import FilterIcon from "@assets/images/filter.png";
import EyeIcon from "@assets/images/eye.png";
import DeleteIcon from "@assets/images/delete.png";

const ReferralListingOfReferralInvestor = () => {
  const location = useLocation();
  const data = [
    {
      id: "01",
      joiningDate: "20/03/2025",
      name: "Kabir Gupta",
      investment: "₹2,95,00,000.45",
      earnings: "₹1,75,320.80",
      tds: "₹17,532.08",
      referrerEarnings: "₹29,000.00",
      referrerTds: "₹580.00",
    },
    {
      id: "02",
      joiningDate: "25/03/2025",
      name: "Ishita Mehra",
      investment: "₹3,60,00,000.90",
      earnings: "₹2,40,000.75",
      tds: "₹24,000.07",
      referrerEarnings: "₹36,000.50",
      referrerTds: "₹720.01",
    },
    {
      id: "03",
      joiningDate: "30/03/2025",
      name: "Devansh Shah",
      investment: "₹1,70,00,000.25",
      earnings: "₹98,500.40",
      tds: "₹9,850.04",
      referrerEarnings: "₹16,500.00",
      referrerTds: "₹330.00",
    },
    {
      id: "04",
      joiningDate: "02/04/2025",
      name: "Ritika Jain",
      investment: "₹4,10,00,000.00",
      earnings: "₹2,95,600.60",
      tds: "₹29,560.06",
      referrerEarnings: "₹41,000.00",
      referrerTds: "₹820.00",
    },
    {
      id: "05",
      joiningDate: "07/04/2025",
      name: "Mohit Bansal",
      investment: "₹2,30,00,000.75",
      earnings: "₹1,60,800.30",
      tds: "₹16,080.03",
      referrerEarnings: "₹23,000.25",
      referrerTds: "₹460.50",
    },
    {
      id: "06",
      joiningDate: "12/04/2025",
      name: "Pallavi Rao",
      investment: "₹5,20,00,000.10",
      earnings: "₹3,85,000.90",
      tds: "₹38,500.09",
      referrerEarnings: "₹55,000.00",
      referrerTds: "₹1,100.00",
    },
    {
      id: "07",
      joiningDate: "18/04/2025",
      name: "Nikhil Arora",
      investment: "₹3,05,00,000.50",
      earnings: "₹2,15,450.00",
      tds: "₹21,545.00",
      referrerEarnings: "₹31,500.00",
      referrerTds: "₹630.00",
    },
    {
      id: "08",
      joiningDate: "22/04/2025",
      name: "Tanvi Desai",
      investment: "₹2,65,00,000.99",
      earnings: "₹1,82,300.25",
      tds: "₹18,230.02",
      referrerEarnings: "₹27,000.00",
      referrerTds: "₹540.00",
    },
    {
      id: "09",
      joiningDate: "27/04/2025",
      name: "Harsh Vora",
      investment: "₹1,60,00,000.40",
      earnings: "₹90,600.00",
      tds: "₹9,060.00",
      referrerEarnings: "₹14,500.00",
      referrerTds: "₹290.00",
    },
    {
      id: "10",
      joiningDate: "01/05/2025",
      name: "Simran Kaur",
      investment: "₹3,85,00,000.20",
      earnings: "₹2,55,800.80",
      tds: "₹25,580.08",
      referrerEarnings: "₹39,000.00",
      referrerTds: "₹780.00",
    },
    {
      id: "11",
      joiningDate: "06/05/2025",
      name: "Siddharth Mishra",
      investment: "₹2,45,00,000.60",
      earnings: "₹1,70,400.45",
      tds: "₹17,040.04",
      referrerEarnings: "₹24,500.00",
      referrerTds: "₹490.00",
    },
    {
      id: "12",
      joiningDate: "10/05/2025",
      name: "Riya Sen",
      investment: "₹4,60,00,000.00",
      earnings: "₹3,30,000.00",
      tds: "₹33,000.00",
      referrerEarnings: "₹47,000.00",
      referrerTds: "₹940.00",
    },
    {
      id: "13",
      joiningDate: "15/05/2025",
      name: "Aman Yadav",
      investment: "₹2,85,00,000.15",
      earnings: "₹1,95,750.00",
      tds: "₹19,575.00",
      referrerEarnings: "₹28,500.00",
      referrerTds: "₹570.00",
    },
    {
      id: "14",
      joiningDate: "20/05/2025",
      name: "Divya Menon",
      investment: "₹3,25,00,000.80",
      earnings: "₹2,20,600.35",
      tds: "₹22,060.03",
      referrerEarnings: "₹33,000.00",
      referrerTds: "₹660.00",
    },
    {
      id: "15",
      joiningDate: "25/05/2025",
      name: "Karthik Subramanian",
      investment: "₹1,95,00,000.00",
      earnings: "₹1,15,000.00",
      tds: "₹11,500.00",
      referrerEarnings: "₹20,000.00",
      referrerTds: "₹400.00",
    },
  ];
  const navigate = useNavigate();
  const [filteredDeal, setFilteredDeal] = useState(data);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(15);
  const [joiningSortOrder, setJoiningSortOrder] = useState("asc");
  const totalItems = filteredDeal.length;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const paginatedData = filteredDeal.slice(startIndex, endIndex);

  const toggleJoiningFilter = () => {
    const sorted = [...filteredDeal].sort((a, b) => {
      const parseDate = (str) => {
        const [day, month, year] = str.split("/");
        return new Date(`${year}-${month}-${day}`);
      };

      const dateA = parseDate(a.joiningDate);
      const dateB = parseDate(b.joiningDate);

      return joiningSortOrder === "asc"
        ? dateA - dateB
        : dateB - dateA;
    });

    setFilteredDeal(sorted);
    setJoiningSortOrder(joiningSortOrder === "asc" ? "desc" : "asc");
    setCurrentPage(1);
  };
  const handleView = (row) => {
    //  Check which flow user is in
    if (location.pathname.includes("/investor/referral/listing")) {
      //  Referral flow
      navigate("/investor/referral/listing/referee", {
        state: { referee: row }
      });
    } else {
      //  Standard flow
      navigate("/investor/referral-listing/referee", {
        state: row
      });
    }
  };

  const handleDelete = (id) => {
    const updated = filteredDeal.filter((item) => item.id !== id);
    setFilteredDeal(updated);
  };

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
                      <th>Sr no.</th>
                      <th className="th-with-filter">
                        Date of Joining
                        <img
                          src={FilterIcon}
                          alt="filter"
                          className="filter-icon"
                          onClick={toggleJoiningFilter}
                        />
                      </th>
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
                      </th>
                      <th>Referrer TDS</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {paginatedData.map((row) => (
                      <tr key={row.id}>
                        <td>{row.id}</td>
                        <td>{row.joiningDate}</td>
                        <td>{row.name}</td>
                        <td>{row.investment}</td>
                        <td>{row.earnings}</td>
                        <td>{row.tds}</td>
                        <td>{row.referrerEarnings}</td>
                        <td>{row.referrerTds}</td>
                        <td className="action-cell">
                          <img
                            src={EyeIcon}
                            alt="view"
                            className="action-icon"
                            onClick={() => handleView(row)}
                          />
                          <img
                            src={DeleteIcon}
                            alt="delete"
                            className="action-icon delete"
                            onClick={() => handleDelete(row.id)}
                          />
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

export default ReferralListingOfReferralInvestor;

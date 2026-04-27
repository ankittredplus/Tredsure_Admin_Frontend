import "./ReferralListing.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import FilterIcon from "@assets/images/filter.png";
import EyeIcon from "@assets/images/eye.png";
import DeleteIcon from "@assets/images/delete.png";

const ReferralListing = () => {
  const data = [
    {
      id: "01",
      joiningDate: "01/01/2025",
      name: "Aarav Sharma",
      investment: "₹2,50,00,000.00",
      earnings: "₹1,25,630.50",
      tds: "₹12,563.05",
      referrerEarnings: "₹25,000.00",
      referrerTds: "₹500.00",
    },
    {
      id: "02",
      joiningDate: "05/01/2025",
      name: "Ananya Iyer",
      investment: "₹3,75,00,000.75",
      earnings: "₹2,10,450.00",
      tds: "₹21,045.00",
      referrerEarnings: "₹35,000.25",
      referrerTds: "₹700.50",
    },
    {
      id: "03",
      joiningDate: "10/01/2025",
      name: "Rohan Singh",
      investment: "₹1,80,00,000.20",
      earnings: "₹95,320.75",
      tds: "₹9,532.07",
      referrerEarnings: "₹18,000.00",
      referrerTds: "₹360.00",
    },
    {
      id: "04",
      joiningDate: "15/01/2025",
      name: "Priya Deshmukh",
      investment: "₹4,20,00,000.10",
      earnings: "₹3,05,780.60",
      tds: "₹30,578.06",
      referrerEarnings: "₹40,000.00",
      referrerTds: "₹800.00",
    },
    {
      id: "05",
      joiningDate: "20/01/2025",
      name: "Arjun Malhotra",
      investment: "₹2,10,00,000.99",
      earnings: "₹1,50,600.45",
      tds: "₹15,060.04",
      referrerEarnings: "₹22,500.75",
      referrerTds: "₹450.15",
    },
    {
      id: "06",
      joiningDate: "25/01/2025",
      name: "Saanvi Kulkarni",
      investment: "₹5,00,00,000.00",
      earnings: "₹3,68,630.66",
      tds: "₹40,958.90",
      referrerEarnings: "₹53,424.66",
      referrerTds: "₹1,068.49",
    },
    {
      id: "07",
      joiningDate: "02/02/2025",
      name: "Vihaan Reddy",
      investment: "₹3,10,00,000.45",
      earnings: "₹2,05,000.00",
      tds: "₹20,500.00",
      referrerEarnings: "₹30,000.00",
      referrerTds: "₹600.00",
    },
    {
      id: "08",
      joiningDate: "07/02/2025",
      name: "Aditi Chatterjee",
      investment: "₹2,80,00,000.80",
      earnings: "₹1,75,450.90",
      tds: "₹17,545.09",
      referrerEarnings: "₹28,000.00",
      referrerTds: "₹560.00",
    },
    {
      id: "09",
      joiningDate: "12/02/2025",
      name: "Kunal Mehta",
      investment: "₹1,50,00,000.00",
      earnings: "₹85,320.40",
      tds: "₹8,532.04",
      referrerEarnings: "₹15,000.00",
      referrerTds: "₹300.00",
    },
    {
      id: "10",
      joiningDate: "18/02/2025",
      name: "Neha Kapoor",
      investment: "₹3,90,00,000.33",
      earnings: "₹2,45,600.20",
      tds: "₹24,560.02",
      referrerEarnings: "₹38,500.00",
      referrerTds: "₹770.00",
    },
    {
      id: "11",
      joiningDate: "22/02/2025",
      name: "Rahul Verma",
      investment: "₹2,60,00,000.10",
      earnings: "₹1,80,450.70",
      tds: "₹18,045.07",
      referrerEarnings: "₹26,000.00",
      referrerTds: "₹520.00",
    },
    {
      id: "12",
      joiningDate: "01/03/2025",
      name: "Sneha Patil",
      investment: "₹4,50,00,000.55",
      earnings: "₹3,20,780.99",
      tds: "₹32,078.09",
      referrerEarnings: "₹45,000.00",
      referrerTds: "₹900.00",
    },
    {
      id: "13",
      joiningDate: "05/03/2025",
      name: "Aditya Nair",
      investment: "₹1,90,00,000.90",
      earnings: "₹1,10,450.00",
      tds: "₹11,045.00",
      referrerEarnings: "₹19,000.00",
      referrerTds: "₹380.00",
    },
    {
      id: "14",
      joiningDate: "10/03/2025",
      name: "Meera Joshi",
      investment: "₹3,20,00,000.00",
      earnings: "₹2,00,000.00",
      tds: "₹20,000.00",
      referrerEarnings: "₹32,000.00",
      referrerTds: "₹640.00",
    },
    {
      id: "15",
      joiningDate: "15/03/2025",
      name: "Yash Patel",
      investment: "₹2,75,00,000.75",
      earnings: "₹1,90,600.60",
      tds: "₹19,060.06",
      referrerEarnings: "₹27,500.00",
      referrerTds: "₹550.00",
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

export default ReferralListing;


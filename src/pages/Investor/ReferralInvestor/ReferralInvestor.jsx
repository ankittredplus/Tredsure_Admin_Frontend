// ReferralsInvestor.jsx
import "../Shared/InvestorDetails/InvestorDetails.css";
import "./ReferralInvestor.css";
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import SearchIcon from "@assets/images/search.png";
import SortIcon from "@assets/images/sort.png";
import EditIcon from "@assets/images/edit.png";
import DownwardArrow from "@assets/images/downwardarrow.png"

const ReferralInvestor = () => {
  const navigate = useNavigate();
  const [codeFilter, setCodeFilter] = useState("");
  const [fromDate, setFromDate] = useState(new Date(2026, 7, 1));
  const [toDate, setToDate] = useState(new Date(2026, 10, 15));
  const [sortOrder, setSortOrder] = useState("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(15);
  const toggleSort = () => {
    setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
  };
  const [selectedReferralRange, setSelectedReferralRange] = useState("");
  const [nameFilter, setNameFilter] = useState("");
  const [panFilter, setPanFilter] = useState("");
  const [userTypeFilter, setUserTypeFilter] = useState("");
  const [investmentDropdownOpen, setInvestmentDropdownOpen] = useState(false);
  const [selectedInvestmentRange, setSelectedInvestmentRange] = useState("");
  const [referralDropdownOpen, setReferralDropdownOpen] = useState(false);
  const [tdsFilter, setTdsFilter] = useState("");
  const investors = [
    {
      srNo: "01",
      name: "Solanki Nimesh Rajendrabhai",
      referralCode: "SOL915S",
      dealsInvested: 200,
      totalInvestment: "₹10,12,052.56",
      panCard: "LMGPS9618P",
      typeOfUser: "Individual",
      referralTds: "₹1.56",
    },
    {
      srNo: "02",
      name: "Rahul Sharma",
      referralCode: "RAH342K",
      dealsInvested: 120,
      totalInvestment: "₹5,45,200.00",
      panCard: "ABCPR1234D",
      typeOfUser: "NRI",
      referralTds: "₹2,10,000.00",
    },
    {
      srNo: "03",
      name: "Priya Patel",
      referralCode: "PRI778P",
      dealsInvested: 85,
      totalInvestment: "₹3,75,890.50",
      panCard: "PRIPT5678L",
      typeOfUser: "Individual",
      referralTds: "₹1,25,450.00",
    },
    {
      srNo: "04",
      name: "Amit Verma",
      referralCode: "AMI908V",
      dealsInvested: 60,
      totalInvestment: "₹2,90,000.00",
      panCard: "AMIVR1122Q",
      typeOfUser: "Individual",
      referralTds: "₹95,000.00",
    },
    {
      srNo: "05",
      name: "Neha Singh",
      referralCode: "NEH556S",
      dealsInvested: 140,
      totalInvestment: "₹6,20,300.75",
      panCard: "NEHSG3344R",
      typeOfUser: "NRI",
      referralTds: "₹2,50,000.00",
    },
    {
      srNo: "06",
      name: "Arjun Reddy",
      referralCode: "ARJ223R",
      dealsInvested: 95,
      totalInvestment: "₹4,10,600.00",
      panCard: "ARJRD8899T",
      typeOfUser: "Individual",
      referralTds: "₹1,80,000.00",
    },
    {
      srNo: "07",
      name: "Kavita Nair",
      referralCode: "KAV332N",
      dealsInvested: 70,
      totalInvestment: "₹2,75,450.25",
      panCard: "KAVNR6677Y",
      typeOfUser: "Individual",
      referralTds: "₹1,05,000.00",
    },
    {
      srNo: "08",
      name: "Vikram Desai",
      referralCode: "VIK889D",
      dealsInvested: 180,
      totalInvestment: "₹8,90,000.00",
      panCard: "VIKDS5566P",
      typeOfUser: "NRI",
      referralTds: "₹3,20,000.00",
    },
    {
      srNo: "09",
      name: "Anjali Gupta",
      referralCode: "ANJ441G",
      dealsInvested: 55,
      totalInvestment: "₹2,10,000.00",
      panCard: "ANJGP9988K",
      typeOfUser: "Company",
      referralTds: "₹80,000.00",
    },
    {
      srNo: "10",
      name: "Rohit Agarwal",
      referralCode: "ROH667A",
      dealsInvested: 160,
      totalInvestment: "₹7,25,300.00",
      panCard: "ROHAG2233M",
      typeOfUser: "Company",
      referralTds: "₹2,95,000.00",
    },
    {
      srNo: "11",
      name: "Sneha Iyer",
      referralCode: "SNE552I",
      dealsInvested: 130,
      totalInvestment: "₹5,90,100.90",
      panCard: "SNEIY4455N",
      typeOfUser: "Individual",
      referralTds: "₹2,20,000.00",
    },
    {
      srNo: "12",
      name: "Karan Malhotra",
      referralCode: "KAR909M",
      dealsInvested: 210,
      totalInvestment: "₹11,50,000.00",
      panCard: "KARMH7788L",
      typeOfUser: "Company",
      referralTds: "₹4,10,000.00",
    },
    {
      srNo: "13",
      name: "Pooja Shah",
      referralCode: "POO771S",
      dealsInvested: 90,
      totalInvestment: "₹3,40,000.00",
      panCard: "POOSH3344C",
      typeOfUser: "NRI",
      referralTds: "₹1,30,000.00",
    },
    {
      srNo: "14",
      name: "Manish Jain",
      referralCode: "MAN222J",
      dealsInvested: 175,
      totalInvestment: "₹9.00",
      panCard: "MANJN5566Z",
      typeOfUser: "Company",
      referralTds: "₹3,60,000.00",
    },
    {
      srNo: "15",
      name: "Deepak Kulkarni",
      referralCode: "DEE118K",
      dealsInvested: 65,
      totalInvestment: "₹2,85,000.00",
      panCard: "DEEKU9900X",
      typeOfUser: "NRI",
      referralTds: "₹1,00,000.00",
    },
  ];
  const getNumericValue = (value) => {
    return parseFloat(value.replace(/[₹,]/g, ""));
  };
  const matchInvestmentRange = (amount) => {
    if (!selectedInvestmentRange) return true;

    const value = getNumericValue(amount);

    switch (selectedInvestmentRange) {
      case "₹0 - ₹1 Lakh":
        return value <= 100000;

      case "₹1 Lakh - ₹5 Lakh":
        return value > 100000 && value <= 500000;

      case "₹5 Lakh - ₹25 Lakh":
        return value > 500000 && value <= 2500000;

      case "₹25 Lakh - ₹1 Crore":
        return value > 2500000 && value <= 10000000;

      case "₹1 Crore - ₹10 Crore":
        return value > 10000000 && value <= 100000000;

      case "₹10 Crore & Above":
        return value > 100000000;

      default:
        return true;
    }
  };
  const matchReferralRange = (amount) => {
    if (!selectedReferralRange) return true;

    const value = parseFloat(amount.replace(/[₹,]/g, ""));

    switch (selectedReferralRange) {
      case "₹0 - ₹1,000":
        return value <= 1000;

      case "₹1,001 - ₹5,000":
        return value > 1000 && value <= 5000;

      case "₹5,001 - ₹10,000":
        return value > 5000 && value <= 10000;

      case "₹10,001 - ₹25,000":
        return value > 10000 && value <= 25000;

      case "₹25,001 - ₹50,000":
        return value > 25000 && value <= 50000;

      case "₹50,001 & Above":
        return value > 50000;

      default:
        return true;
    }
  };
  const filteredInvestors = investors.filter((inv) =>
    inv.name.toLowerCase().includes(nameFilter.toLowerCase()) &&
    inv.referralCode.toLowerCase().includes(codeFilter.toLowerCase()) &&
    matchInvestmentRange(inv.totalInvestment) &&
    inv.panCard.toLowerCase().includes(panFilter.toLowerCase()) &&
    (!userTypeFilter || inv.typeOfUser === userTypeFilter) &&
    matchReferralRange(inv.referralTds)
  );
  const referralRanges = [
    "₹0 - ₹1,000",
    "₹1,001 - ₹5,000",
    "₹5,001 - ₹10,000",
    "₹10,001 - ₹25,000",
    "₹25,001 - ₹50,000",
    "₹50,001 & Above"
  ];
  const sortedInvestors = [...filteredInvestors].sort((a, b) => {
    if (sortOrder === "asc") {
      return a.name.localeCompare(b.name);
    } else {
      return b.name.localeCompare(a.name);
    }
  });
  const totalItems = sortedInvestors.length;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const paginatedInvestors = sortedInvestors.slice(startIndex, endIndex);
  const investmentRanges = [
    "₹0 - ₹1 Lakh",
    "₹1 Lakh - ₹5 Lakh",
    "₹5 Lakh - ₹25 Lakh",
    "₹25 Lakh - ₹1 Crore",
    "₹1 Crore - ₹10 Crore",
    "₹10 Crore & Above"
  ];
  const userDropdownRef = useRef(null);
  const investmentDropdownRef = useRef(null);
  const referralDropdownRef = useRef(null);
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (userDropdownRef.current && !userDropdownRef.current.contains(e.target)) {
        setUserDropdownOpen(false);
      }
      if (investmentDropdownRef.current && !investmentDropdownRef.current.contains(e.target)) {
        setInvestmentDropdownOpen(false);
      }
      if (referralDropdownRef.current && !referralDropdownRef.current.contains(e.target)) {
        setReferralDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="standard-investor-page referral-investor-page">
      {/* HEADER */}
      <div className="si-header">
        <div className="si-left">
        </div>

        {/* DATE FILTERS */}
        <div className="si-date-filters">

          {/* Row 1 */}
          <div className="date-title">Select Date</div>

          {/* Row 2 */}
          <div className="date-row">

            <div className="date-field">
              <span className="date-label">From</span>
              <div className="date-input-wrapper">
                <DatePicker
                  selected={fromDate}
                  onChange={(date) => setFromDate(date)}
                  dateFormat="dd MMMM, yyyy"
                  className="date-input"
                />
                <img src={DownwardArrow} alt="" className="date-input-icon" />
              </div>
            </div>

            <div className="date-field">
              <span className="date-label">To</span>
              <div className="date-input-wrapper">
                <DatePicker
                  selected={toDate}
                  onChange={(date) => setToDate(date)}
                  dateFormat="dd MMMM, yyyy"
                  className="date-input"
                />
                <img src={DownwardArrow} alt="" className="date-input-icon" />
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* TABLE+ PAGINATION */}
      <div className="page-wrapper">
        <div className="vendor-table-container">
          <div className="page-wrapper">

            <div className="si-table-scroll-outer">
              <div className="si-table-card">
                <table>
                  <thead>
                    <tr className="th-row">
                      <th>
                        <div className="th-content">
                          <span>Sr no.</span>
                          <div className="th-spacer"></div>
                        </div>
                      </th>
                      <th className="sortable">
                        <div className="th-content">
                          <span className="th-label">
                            Referee Name
                            <img
                              src={SortIcon}
                              className={`sort-img ${sortOrder}`}
                              onClick={toggleSort}
                              style={{ cursor: "pointer" }}
                            />
                          </span>

                          <div className="filter-input-wrapper">
                            <img src={SearchIcon} className="filter-icon" />
                            <input
                              className="table-filter"
                              placeholder="Investor name"
                              value={nameFilter}
                              onChange={(e) => setNameFilter(e.target.value)}
                            />
                          </div>
                        </div>
                      </th>
                      <th className="sortable">
                        <div className="th-content">
                          <span className="th-label">
                            Referral code
                            <img
                              src={SortIcon}
                              className={`sort-img ${sortOrder}`}
                              onClick={toggleSort}
                              style={{ cursor: "pointer" }}
                            />
                          </span>

                          <div className="filter-input-wrapper">
                            <img src={SearchIcon} className="filter-icon" />
                            <input
                              className="table-filter"
                              placeholder="Referral code"
                              value={codeFilter}
                              onChange={(e) => setCodeFilter(e.target.value)}
                            />
                          </div>
                        </div>
                      </th>
                      <th>
                        <div className="th-content">
                          <span>Deals Invested</span>
                          <div className="th-spacer"></div>
                        </div>
                      </th>
                      <th>
                        <div className="th-content">
                          <span className="column-title" style={{ color: "#ffffff" }}>Total Investment</span>
                          <div className="investment-dropdown" ref={investmentDropdownRef}>
                            <div
                              className="dropdown-selected"
                              onClick={() =>
                                setInvestmentDropdownOpen((prev) => !prev)
                              }
                            >
                              <span style={{ color: selectedInvestmentRange ? "#ffffff" : "#aaaaaa", margin: "0" }}>
                                {selectedInvestmentRange || "Select Range"}
                              </span>
                              <span className={`arrow ${investmentDropdownOpen ? "" : ""}`}>
                                ⌄
                              </span>
                            </div>

                            {investmentDropdownOpen && (
                              <div className="investment-popup">
                                {investmentRanges.map((range) => (
                                  <div
                                    key={range}
                                    className={`investment-item ${selectedInvestmentRange === range ? "active" : ""
                                      }`}
                                    onClick={() => {
                                      setSelectedInvestmentRange(range);
                                      setInvestmentDropdownOpen(false);
                                    }}
                                  >
                                    {range}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </th>
                      <th>
                        <div className="th-content">
                          <span>PAN card</span>
                          <div className="filter-input-wrapper">
                            <img src={SearchIcon} className="filter-icon" alt="Search" />
                            <input
                              className="table-filter"
                              placeholder="PAN card"
                              value={panFilter}
                              onChange={(e) => setPanFilter(e.target.value)}
                            />
                          </div>
                        </div>
                      </th>
                      <th>
                        <div className="th-content">
                          <span className="column-title" style={{ color: "#ffffff" }}>Referral TDS</span>

                          <div className="investment-dropdown" ref={referralDropdownRef}>
                            <div
                              className="dropdown-selected"
                              onClick={() =>
                                setReferralDropdownOpen((prev) => !prev)
                              }
                            >
                              <span style={{ color: selectedReferralRange ? "#ffffff" : "#aaaaaa", margin: "0" }}>
                                {selectedReferralRange || "Select Range"}
                              </span>
                              <span className={`arrow ${referralDropdownOpen ? "rotate" : ""}`}>
                                ⌄
                              </span>
                            </div>

                            {referralDropdownOpen && (
                              <div className="investment-popup">
                                {referralRanges.map((range) => (
                                  <div
                                    key={range}
                                    className={`investment-item ${selectedReferralRange === range ? "active" : ""
                                      }`}
                                    onClick={() => {
                                      setSelectedReferralRange(range);
                                      setReferralDropdownOpen(false);
                                    }}
                                  >
                                    {range}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </th>
                      <th>
                        <div className="th-content">
                          <span>Action</span>
                          <div className="th-spacer"></div>
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedInvestors.map((item, i) => (
                      <tr key={i}>
                        <td>{item.srNo}</td>
                        {/* <td
                  className="investor-link"
                > */}
                        <td>
                          {item.name}
                        </td>
                        <td>{item.referralCode}</td>
                        <td>{item.dealsInvested}</td>
                        <td>{item.totalInvestment}</td>
                        <td>{item.panCard}</td>
                        <td>{item.referralTds}</td>
                        <td className="action-cell">
                          <img
                            src={EditIcon}
                            alt="edit"
                            className="action-icon"
                            onClick={() =>
                              navigate("/investor/details/referrals", {
                                state: {
                                  mode: "edit",
                                  investor: item
                                }
                              })
                            }
                          />
                          <span
                            className="view-icon"
                            onClick={() =>
                              navigate("/investor/details/referrals", {
                                state: {
                                  mode: "view",
                                  investor: item
                                }
                              })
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
                    <option value={50}>50</option>
                    <option value={25}>25</option>
                    <option value={10}>10</option>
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

export default ReferralInvestor;

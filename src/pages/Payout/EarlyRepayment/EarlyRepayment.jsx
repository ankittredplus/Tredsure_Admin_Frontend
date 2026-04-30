import "@pages/Investor/Shared/InvestorDetails/InvestorDetails.css";
import "../Repayment/Repayment.css";
import { useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import SortIcon from "@assets/images/sort.png";
import SearchIcon from "@assets/images/search.png";

const EarlyRepayment = () => {
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const [repaymentOpen, setRepaymentOpen] = useState(false);
  const [repayFrom, setRepayFrom] = useState(null);
  const [repayTo, setRepayTo] = useState(null);
  const formatDate = (date) => {
    if (!date) return "Select Date";
    return date.toLocaleDateString("en-GB");
  };
  const [amountDropdownOpen, setAmountDropdownOpen] = useState(false);
  const [selectedAmountRange, setSelectedAmountRange] = useState("");
  const [totalDropdownOpen, setTotalDropdownOpen] = useState(false);
  const [selectedTotalRange, setSelectedTotalRange] = useState("");
  const amountRanges = [
    "0 - 1 Lakh",
    "1 Lakh - 5 Lakh",
    "5 Lakh - 10 Lakh",
    "10 Lakh+",
  ];
  const [nameFilter, setNameFilter] = useState("");
  const [sortConfig, setSortConfig] = useState({
    key: "",
    order: "asc",
  });
  const toggleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      order: prev.key === key && prev.order === "asc" ? "desc" : "asc",
    }));
  };
  const closeAllDropdowns = () => {
    setAmountDropdownOpen(false);
    setTotalDropdownOpen(false);
    setRepaymentOpen(false);
  };
  const data = [
    {
      name: "Tata Power Renewable Energy Ltd",
      dealAmount: 1.75,
      totalAmount: 1.25,
      repaymentDate: "12/01/2025",
      earlyDays: 15,
      isAssured: true,
    },
    {
      name: "Reliance Industries Limited",
      dealAmount: 1500000.0,
      totalAmount: 1650000.5,
      repaymentDate: "25/03/2025",
      earlyDays: 30,
      isAssured: false,
    },
    {
      name: "Adani Green Energy Ltd",
      dealAmount: 720500.4,
      totalAmount: 800000.0,
      repaymentDate: "05/02/2025",
      earlyDays: 12,
      isAssured: true,
    },
    {
      name: "Larsen & Toubro Ltd",
      dealAmount: 2000000.99,
      totalAmount: 2300000.75,
      repaymentDate: "18/04/2025",
      earlyDays: 40,
      isAssured: false,
    },
    {
      name: "Mahindra & Mahindra Ltd",
      dealAmount: 950000.0,
      totalAmount: 1020000.0,
      repaymentDate: "29/01/2025",
      earlyDays: 18,
      isAssured: true,
    },
    {
      name: "Infosys Limited",
      dealAmount: 1250000.5,
      totalAmount: 1350000.75,
      repaymentDate: "10/05/2025",
      earlyDays: 25,
      isAssured: false,
    },
    {
      name: "Wipro Limited",
      dealAmount: 640000.25,
      totalAmount: 700000.5,
      repaymentDate: "22/02/2025",
      earlyDays: 10,
      isAssured: true,
    },
    {
      name: "HDFC Bank Limited",
      dealAmount: 1750000.0,
      totalAmount: 1900000.0,
      repaymentDate: "15/06/2025",
      earlyDays: 35,
      isAssured: false,
    },
    {
      name: "ICICI Bank Limited",
      dealAmount: 1320000.75,
      totalAmount: 1450000.0,
      repaymentDate: "08/03/2025",
      earlyDays: 28,
      isAssured: true,
    },
    {
      name: "Axis Bank Limited",
      dealAmount: 880000.0,
      totalAmount: 940000.2,
      repaymentDate: "27/07/2025",
      earlyDays: 16,
      isAssured: false,
    },
    {
      name: "State Bank of India",
      dealAmount: 2100000.0,
      totalAmount: 2350000.5,
      repaymentDate: "19/08/2025",
      earlyDays: 50,
      isAssured: true,
    },
    {
      name: "Bajaj Finance Limited",
      dealAmount: 990000.99,
      totalAmount: 1100000.0,
      repaymentDate: "03/09/2025",
      earlyDays: 22,
      isAssured: false,
    },
    {
      name: "HCL Technologies Limited",
      dealAmount: 760000.45,
      totalAmount: 820000.0,
      repaymentDate: "11/10/2025",
      earlyDays: 14,
      isAssured: true,
    },
    {
      name: "Kotak Mahindra Bank",
      dealAmount: 1420000.0,
      totalAmount: 1550000.3,
      repaymentDate: "21/11/2025",
      earlyDays: 32,
      isAssured: false,
    },
    {
      name: "Sun Pharma Industries Ltd",
      dealAmount: 670000.0,
      totalAmount: 730000.75,
      repaymentDate: "30/12/2025",
      earlyDays: 9,
      isAssured: true,
    },
  ];
  const applyRangeFilter = (value, range) => {
    if (!range) return true;   
    const amount = value;
    if (range === "0 - 1 Lakh") return amount <= 100000;
    if (range === "1 Lakh - 5 Lakh") return amount > 100000 && amount <= 500000;
    if (range === "5 Lakh - 10 Lakh") return amount > 500000 && amount <= 1000000;
    if (range === "10 Lakh+") return amount > 1000000;

    return true;
  };
  const isWithinDateRange = (date) => {
    if (!repayFrom && !repayTo) return true;

    const itemDate = new Date(date);

    if (repayFrom && itemDate < repayFrom) return false;
    if (repayTo && itemDate > repayTo) return false;

    return true;
  };

  const filtered = data.filter((item) => {
    return (
      item.name.toLowerCase().includes(nameFilter.toLowerCase()) &&
      applyRangeFilter(item.dealAmount, selectedAmountRange) &&
      applyRangeFilter(item.totalAmount, selectedTotalRange) &&
      isWithinDateRange(item.repaymentDate)
    );
  });

  const sorted = [...filtered].sort((a, b) => {
    if (!sortConfig.key) return 0;

    if (sortConfig.order === "asc") {
      return a[sortConfig.key] > b[sortConfig.key] ? 1 : -1;
    } else {
      return a[sortConfig.key] < b[sortConfig.key] ? 1 : -1;
    }
  });
  const getTextColor = (value) => (value ? "#ffffff" : "#aaaaaa");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(15);
  const totalItems = sorted.length;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const paginated = sorted.slice(startIndex, endIndex);
  useEffect(() => {
    const handleClickOutside = (event) => {
      const isInside = dropdownRef.current?.contains(event.target);
      const isDatePicker = event.target.closest(".react-datepicker");

      if (!isInside && !isDatePicker) {
        closeAllDropdowns();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (repayFrom && repayTo) {
      closeAllDropdowns();
      setCurrentPage(1);
    }
  }, [repayFrom, repayTo]);
  return (
    <div className="investor-details-page admin-wallet-page repayment-page">

      {/* ================= SUMMARY ROW ================= */}
      <div className="wallet-summary-row">

        {/* LEFT SIDE */}
        <div className="master-summary">
          <div className="summary-box">
            <p className="summary-title">Total Monthly Early Repayment</p>
            <div className="summary-value-row">
              <h2>₹12,20,000</h2>
              <h4 className="summary-month">April</h4>
            </div>
          </div>

          <div className="summary-box">
            <p className="summary-title">Total Unpaid Amount</p>
            <h2>₹1,20,000</h2>
          </div>

          <div className="summary-box">
            <p className="summary-title">Total Paid Amount </p>
            <h2>24</h2>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="profile-actions">
          <button className="btn-primary">
            Download Excel
          </button>

          <button className="btn-success" onClick={() => navigate("/payout/earlyrepayment/past")} >
           Past Early Repayments
          </button>
        </div>

      </div>

      {/* TABLE */}
      {/* TABLE + PAGINATION */}
      <div className="page-wrapper">
        <div className="vendor-table-container">
          <div className="page-wrapper">

            <div className="si-table-scroll-outer">
              <div className="si-table-card" ref={dropdownRef}>
                <div className="si-table-inner">
                  <table>
                    <thead>
                      <tr className="th-row">

                        <th>
                          <div className="th-content">
                            <span>Sr no.</span>
                          </div>
                        </th>

                        <th className="sortable" >
                          <div className="th-content">

                            <span className="th-label">
                              Investors Name
                              <img
                                src={SortIcon}
                                alt="sort"
                                className={`sort-img ${sortConfig.key === "name" ? sortConfig.order : ""
                                  }`}
                                onClick={() => toggleSort("name")}
                              />
                            </span>

                            <div className="filter-input-wrapper">
                              <img src={SearchIcon} className="filter-icon" />
                              <input
                                className="table-filter"
                                placeholder="Search"
                                value={nameFilter}
                                onChange={(e) => setNameFilter(e.target.value)}
                                onClick={(e) => e.stopPropagation()}
                              />
                            </div>

                          </div>
                        </th>

                        <th className="sortable" >
                          <div className="th-content">

                            <span className="th-label">
                              Net Repayment After TDS
                              <img src={SortIcon} className="sort-img" onClick={() => toggleSort("dealAmount")} />
                            </span>

                            <div className="investment-dropdown">
                              <div
                                className="dropdown-selected"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (amountDropdownOpen) {
                                    setAmountDropdownOpen(false);
                                  } else {
                                    closeAllDropdowns();
                                    setAmountDropdownOpen(true);
                                  }
                                }}
                              >
                                <span style={{ color: getTextColor(selectedAmountRange), margin: "0" }}>
                                  {selectedAmountRange || "Select Range"}
                                </span>
                                <span className="arrow">⌄</span>
                              </div>

                              {amountDropdownOpen && (
                                <div className="investment-popup">
                                  {amountRanges.map((range) => (
                                    <div
                                      key={range}
                                      className={`investment-item ${selectedAmountRange === range ? "active" : ""
                                        }`}
                                      onClick={() => {
                                        setSelectedAmountRange(range);
                                        setAmountDropdownOpen(false);
                                        setCurrentPage(1);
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

                        <th className="sortable" >
                          <div className="th-content">

                            <span className="th-label">
                              Vendor Payout Transfer
                              <img src={SortIcon} className="sort-img" onClick={() => toggleSort("totalAmount")} />
                            </span>

                            <div className="investment-dropdown">
                              <div
                                className="dropdown-selected"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (totalDropdownOpen) {
                                    setTotalDropdownOpen(false);
                                  } else {
                                    closeAllDropdowns();
                                    setTotalDropdownOpen(true);
                                  }
                                }}
                              >
                                <span style={{ color: getTextColor(selectedTotalRange), margin: "0" }}>
                                  {selectedTotalRange || "Select Range"}
                                </span>
                                <span className="arrow">⌄</span>
                              </div>

                              {totalDropdownOpen && (
                                <div className="investment-popup">
                                  {amountRanges.map((range) => (
                                    <div
                                      key={range}
                                      className={`investment-item ${selectedTotalRange === range ? "active" : ""
                                        }`}
                                      onClick={() => {
                                        setSelectedTotalRange(range);
                                        setTotalDropdownOpen(false);
                                        setCurrentPage(1);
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

                        <th className="sortable" >
                          <div className="th-content">
                            <span className="th-label">
                              Early Repaid Days
                              <img src={SortIcon} className="sort-img" onClick={() => toggleSort("earlyDays")} />
                            </span>
                          </div>
                        </th>

                        <th className="sortable" >
                          <div className="th-content">

                            {/* LABEL + SORT */}
                            <span className="th-label">
                              Early Requested Date
                              <img
                                src={SortIcon}
                                alt="sort"
                                className={`sort-img ${sortConfig.key === "repaymentDate" ? sortConfig.order : ""
                                  }`}
                                onClick={() => toggleSort("repaymentDate")}
                              />
                            </span>

                            {/* DATE DROPDOWN */}
                            <div className="investment-dropdown">
                              <div
                                className="dropdown-selected"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (repaymentOpen) {
                                    setRepaymentOpen(false);
                                  } else {
                                    closeAllDropdowns();
                                    setRepaymentOpen(true);
                                  }
                                }}
                              >
                                <span style={{ color: getTextColor(repayFrom && repayTo), margin: "0" }}>
                                  {repayFrom && repayTo
                                    ? `${formatDate(repayFrom)} ⇄ ${formatDate(repayTo)}`
                                    : "Select Date"}
                                </span>
                                <span className="arrow">⌄</span>
                              </div>

                              {repaymentOpen && (
                                <div className="investment-popup">

                                  <DatePicker
                                    selected={repayFrom}
                                    onChange={(date) => setRepayFrom(date)}
                                    selectsStart
                                    startDate={repayFrom}
                                    endDate={repayTo}
                                    placeholderText="From Date"
                                    dateFormat="dd/MM/yyyy"
                                    className="date-input"
                                    portalId="root-portal"
                                  />

                                  <DatePicker
                                    selected={repayTo}
                                    onChange={(date) => setRepayTo(date)}
                                    selectsEnd
                                    startDate={repayFrom}
                                    endDate={repayTo}
                                    minDate={repayFrom}
                                    placeholderText="To Date"
                                    dateFormat="dd/MM/yyyy"
                                    className="date-input"
                                  />

                                </div>
                              )}
                            </div>

                          </div>
                        </th>

                        <th>
                          <div className="th-content">
                            <span>Action</span>
                          </div>
                        </th>

                      </tr>
                    </thead>

                    <tbody>
                      {paginated.map((item, index) => (
                        <tr
                          key={index}
                          className={item.isAssured ? "assured-row" : ""}
                        >

                          <td>{String(startIndex + index + 1).padStart(2, "0")}</td>

                          <td>{item.name}</td>

                          <td>₹{item.dealAmount.toLocaleString()}</td>

                          <td>₹{item.totalAmount.toLocaleString()}</td>

                          <td>{item.earlyDays}</td>
                          <td>{item.repaymentDate}</td>


                          <td>
                            <span
                              className="action-icon"
                              style={{ cursor: "pointer" }}
                              onClick={() => navigate("/payout/earlyrepayment/detail")}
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
            </div>

            <div className="si-pagination">
              {/* LEFT SIDE WRAPPER */}
              <div className="si-pagination-left">

                <div className="pagination-controls">
                  <button className="page-btn" onClick={() => setCurrentPage(1)} >«</button>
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
                  <button className="page-btn" onClick={() => setCurrentPage(Math.ceil(totalItems / itemsPerPage))} >»</button>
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

export default EarlyRepayment;
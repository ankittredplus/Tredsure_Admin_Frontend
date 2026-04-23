import "@pages/Investor/Shared/InvestorDetails/InvestorDetails.css";
import "./Repayment.css";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import SortIcon from "../../../assets/images/sort.png";
const Repayment = () => {
  const navigate = useNavigate();
  const [repaymentOpen, setRepaymentOpen] = useState(false);
  const [repayFrom, setRepayFrom] = useState(null);
  const [repayTo, setRepayTo] = useState(null);
  const formatDate = (date) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-GB");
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
  const data = [
    {
      name: "Tata Power Renewable Energy Ltd",
      dealAmount: 1.75,
      totalAmount: 1.25,
      repaymentDate: "12/01/2025",
      investors: 15,
      isAssured: true,
    },
    {
      name: "Reliance Industries Limited",
      dealAmount: 1500000.0,
      totalAmount: 1650000.5,
      repaymentDate: "25/03/2025",
      investors: 30,
      isAssured: false,
    },
    {
      name: "Adani Green Energy Ltd",
      dealAmount: 720500.4,
      totalAmount: 800000.0,
      repaymentDate: "05/02/2025",
      investors: 12,
      isAssured: true,
    },
    {
      name: "Larsen & Toubro Ltd",
      dealAmount: 2000000.99,
      totalAmount: 2300000.75,
      repaymentDate: "18/04/2025",
      investors: 40,
      isAssured: false,
    },
    {
      name: "Mahindra & Mahindra Ltd",
      dealAmount: 950000.0,
      totalAmount: 1020000.0,
      repaymentDate: "29/01/2025",
      investors: 18,
      isAssured: true,
    },
    {
      name: "Infosys Limited",
      dealAmount: 1250000.5,
      totalAmount: 1350000.75,
      repaymentDate: "10/05/2025",
      investors: 25,
      isAssured: false,
    },
    {
      name: "Wipro Limited",
      dealAmount: 640000.25,
      totalAmount: 700000.5,
      repaymentDate: "22/02/2025",
      investors: 10,
      isAssured: true,
    },
    {
      name: "HDFC Bank Limited",
      dealAmount: 1750000.0,
      totalAmount: 1900000.0,
      repaymentDate: "15/06/2025",
      investors: 35,
      isAssured: false,
    },
    {
      name: "ICICI Bank Limited",
      dealAmount: 1320000.75,
      totalAmount: 1450000.0,
      repaymentDate: "08/03/2025",
      investors: 28,
      isAssured: true,
    },
    {
      name: "Axis Bank Limited",
      dealAmount: 880000.0,
      totalAmount: 940000.2,
      repaymentDate: "27/07/2025",
      investors: 16,
      isAssured: false,
    },
    {
      name: "State Bank of India",
      dealAmount: 2100000.0,
      totalAmount: 2350000.5,
      repaymentDate: "19/08/2025",
      investors: 50,
      isAssured: true,
    },
    {
      name: "Bajaj Finance Limited",
      dealAmount: 990000.99,
      totalAmount: 1100000.0,
      repaymentDate: "03/09/2025",
      investors: 22,
      isAssured: false,
    },
    {
      name: "HCL Technologies Limited",
      dealAmount: 760000.45,
      totalAmount: 820000.0,
      repaymentDate: "11/10/2025",
      investors: 14,
      isAssured: true,
    },
    {
      name: "Kotak Mahindra Bank",
      dealAmount: 1420000.0,
      totalAmount: 1550000.3,
      repaymentDate: "21/11/2025",
      investors: 32,
      isAssured: false,
    },
    {
      name: "Sun Pharma Industries Ltd",
      dealAmount: 670000.0,
      totalAmount: 730000.75,
      repaymentDate: "30/12/2025",
      investors: 9,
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

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(50);
  const totalItems = sorted.length;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const paginated = sorted.slice(startIndex, endIndex);
  useEffect(() => {
    const handleClickOutside = () => setShowMenu(false);
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <div className="investor-details-page admin-wallet-page">

      {/* ================= SUMMARY ROW ================= */}
      <div className="wallet-summary-row">

        {/* LEFT SIDE */}
        <div className="master-summary">

                <div className="summary-box">
                  <p className="summary-title">Total Monthly Repayment</p>
                  <div className="summary-value-row">
                    <h2>₹12,20,000</h2>
                    <h4 className="summary-month">April</h4>
                  </div>
                </div>

                <div className="summary-box">
                  <p className="summary-title">Total Unpaid Amount</p>
                  <div className="summary-value-row">
                  <h2>₹1,20,000</h2>
                  <h4 className="summary-month">April</h4>
                  </div>
                </div>

                <div className="summary-box">
                  <p className="summary-title">Total Paid Amount </p>
                  <div className="summary-value-row">
                  <h2>₹1,20,000</h2>
                  <h4 className="summary-month">April</h4>
                  </div>
                </div>

                <div className="summary-box">
                  <p className="summary-title">Upcoming Repayment </p>
                  <div className="summary-value-row">
                  <h2>₹1,20,000</h2>
                  <h4 className="summary-month">May</h4>
                  </div>
                </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="profile-actions">
          <button className="btn-primary">
            Download Excel
          </button>

          <button className="btn-success" onClick={() => navigate("/payout/repayment/past")} >
           Past Repayments
          </button>
        </div>

      </div>

      {/* TABLE */}
      <div className="si-table-card">
        <table>
          <thead>
            <tr className="th-row">

              <th>
                <div className="th-content">
                  <span>Sr no.</span>
                </div>
              </th>

              <th>
                <div className="th-content">
                  <span>Name</span>                                  
                  <div className="filter-input-wrapper">
                    <input
                      className="table-filter"
                      placeholder="Search..."
                      value={nameFilter}
                      onChange={(e) => setNameFilter(e.target.value)}
                    />
                  </div>
                </div>
              </th>

              <th className="sortable" onClick={() => toggleSort("dealAmount")}>
                <div className="th-content">

                  <span className="th-label">
                    Deal Amount
                    <img src={SortIcon} className="sort-img" />
                  </span>

                  <div className="investment-dropdown">
                    <div
                      className="dropdown-selected"
                      onClick={(e) => {
                        e.stopPropagation(); 
                        setAmountDropdownOpen((p) => !p);
                        setTotalDropdownOpen(false);
                      }}
                    >
                      {selectedAmountRange || "Select Range"}
                      <span className="arrow">⌄</span>
                    </div>
                    
                    {amountDropdownOpen && (
                      <div className="investment-popup">
                        {amountRanges.map((range) => (
                          <div
                            key={range}
                            className={`investment-item ${
                              selectedAmountRange === range ? "active" : ""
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

              <th className="sortable" onClick={() => toggleSort("totalAmount")}>
                <div className="th-content">

                  <span className="th-label">
                    Total Overall Amount
                    <img src={SortIcon} className="sort-img" />
                  </span>

                  <div className="investment-dropdown">
                    <div
                      className="dropdown-selected"
                      onClick={(e) => {
                        e.stopPropagation();
                        setTotalDropdownOpen((p) => !p);
                        setAmountDropdownOpen(false);
                      }}
                    >
                      {selectedTotalRange || "Select Range"}
                      <span className="arrow">⌄</span>
                    </div>
                    
                    {totalDropdownOpen && (
                      <div className="investment-popup">
                        {amountRanges.map((range) => (
                          <div
                            key={range}
                            className={`investment-item ${
                              selectedTotalRange === range ? "active" : ""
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
              
              <th className="sortable" onClick={() => toggleSort("repaymentDate")}>
                <div className="th-content">

                  {/* LABEL + SORT */}
                  <span className="th-label">
                    Repayment Date
                    <img
                      src={SortIcon}
                      alt="sort"
                      className={`sort-img ${
                        sortConfig.key === "repaymentDate" ? sortConfig.order : ""
                      }`}
                    />
                  </span>
                    
                  {/* DATE DROPDOWN */}
                  <div className="investment-dropdown">
                    <div
                      className="dropdown-selected"
                      onClick={(e) => {
                        e.stopPropagation();
                        setRepaymentOpen((p) => !p);
                      }}
                    >
                      {repayFrom && repayTo
                        ? `${formatDate(repayFrom)} ⇄ ${formatDate(repayTo)}`
                        : "Select Date"}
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
                  <span>No. Investor</span>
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
              
                  <td 
                  style={{ cursor: "pointer" }}
                  onClick={() => navigate("/payout/repayment/detail")}>{item.name}
                  </td>
              
                  <td>₹{item.dealAmount.toLocaleString()}</td>
              
                  <td>₹{item.totalAmount.toLocaleString()}</td>
              
                  <td>{item.repaymentDate}</td>
              
                  <td>{item.investors}</td>
              
                  <td>
                    <span
                      className="action-icon"
                      style={{ cursor: "pointer" }}
                      onClick={() => navigate("/payout/repayment/detail")}
                    >
                      👁
                    </span>
                  </td>
              
                </tr>
              ))}
            </tbody>
        </table>
      </div>

      {/* PAGINATION (EXACT SAME) */}
      <div className="si-pagination">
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

        <div className="page-counter">
          {endIndex}/{totalItems}
        </div>
      </div>

    </div>
  );
};

export default Repayment;
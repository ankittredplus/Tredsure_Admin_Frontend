import "./PastRepayment.css"
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import SortIcon from "@assets/images/sort.png";
import SearchIcon from "@assets/images/search.png";

const PastRepayment = () => {
  const navigate = useNavigate();
  const dropdownRef = useRef(null);
  const data = [
    {
      id: 1,
      vendor: "Shanghai Electric India Private Limited",
      date: "03/11/2025",
      repayment: 1012052.56,
      balance: 982000.12,
      isAssured: true,
    },
    {
      id: 2,
      vendor: "Tata Power Renewable Energy Ltd",
      date: "15/10/2025",
      repayment: 850000.75,
      balance: 760500.20,
      isAssured: false,
    },
    {
      id: 3,
      vendor: "Adani Green Energy Limited",
      date: "21/09/2025",
      repayment: 1205000.00,
      balance: 1102000.45,
      isAssured: true,
    },
    {
      id: 4,
      vendor: "Larsen & Toubro Limited",
      date: "05/08/2025",
      repayment: 675300.90,
      balance: 600100.00,
      isAssured: false,
    },
    {
      id: 5,
      vendor: "Reliance Industries Limited",
      date: "12/07/2025",
      repayment: 1500000.00,
      balance: 1450000.75,
      isAssured: true,
    },
    {
      id: 6,
      vendor: "NTPC Limited",
      date: "30/06/2025",
      repayment: 920450.60,
      balance: 880000.30,
      isAssured: false,
    },
    {
      id: 7,
      vendor: "JSW Steel Limited",
      date: "18/05/2025",
      repayment: 780000.25,
      balance: 720500.10,
      isAssured: true,
    },
    {
      id: 8,
      vendor: "Vedanta Limited",
      date: "25/04/2025",
      repayment: 640300.80,
      balance: 600000.00,
      isAssured: false,
    },
    {
      id: 9,
      vendor: "Hindustan Unilever Limited",
      date: "10/03/2025",
      repayment: 550000.00,
      balance: 500200.50,
      isAssured: true,
    },
    {
      id: 10,
      vendor: "Infosys Limited",
      date: "28/02/2025",
      repayment: 980000.40,
      balance: 940000.00,
      isAssured: false,
    },
    {
      id: 11,
      vendor: "Wipro Limited",
      date: "14/01/2025",
      repayment: 430000.60,
      balance: 400000.20,
      isAssured: true,
    },
    {
      id: 12,
      vendor: "HCL Technologies Limited",
      date: "22/12/2024",
      repayment: 720000.00,
      balance: 700500.50,
      isAssured: false,
    },
    {
      id: 13,
      vendor: "Mahindra & Mahindra Limited",
      date: "09/11/2024",
      repayment: 810000.75,
      balance: 780000.10,
      isAssured: true,
    },
    {
      id: 14,
      vendor: "Bharat Petroleum Corporation Limited",
      date: "01/10/2024",
      repayment: 660000.30,
      balance: 620000.00,
      isAssured: false,
    },
    {
      id: 15,
      vendor: "Oil and Natural Gas Corporation",
      date: "17/09/2024",
      repayment: 1100000.00,
      balance: 1050000.90,
      isAssured: true,
    },
  ];
  const [sortConfig, setSortConfig] = useState({
    key: "date",
    order: "asc",
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [dateOpen, setDateOpen] = useState(false);
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);

  const [amountOpen, setAmountOpen] = useState(false);
  const [selectedRange, setSelectedRange] = useState("");

  const [balanceOpen, setBalanceOpen] = useState(false);
  const [selectedBalanceRange, setSelectedBalanceRange] = useState("");

  const closeAllDropdowns = () => {
    setDateOpen(false);
    setAmountOpen(false);
    setBalanceOpen(false);
  };

  const formatDate = (date) => {
    if (!date) return "Select Date";
    return date.toLocaleDateString("en-GB");
  };

  // ---------------------Helper functions--------------------

  const toggleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      order: prev.key === key && prev.order === "asc" ? "desc" : "asc",
    }));
  };

  const parseDate = (dateStr) => {
    return new Date(dateStr.split("/").reverse().join("-"));
  };

  const matchDateRange = (dateStr) => {
    if (!fromDate && !toDate) return true;

    const d = parseDate(dateStr);

    if (fromDate && d < fromDate) return false;
    if (toDate && d > toDate) return false;

    return true;
  };

  const matchAmountRange = (amount) => {
    if (!selectedRange) return true;

    if (selectedRange === "₹0 - ₹1 Lakh") return amount <= 100000;

    if (selectedRange === "₹1 Lakh - ₹5 Lakh")
      return amount > 100000 && amount <= 500000;

    if (selectedRange === "₹5 Lakh - ₹25 Lakh")
      return amount > 500000 && amount <= 2500000;

    return true;
  };

  const matchBalanceRange = (amount) => {
    if (!selectedBalanceRange) return true;

    if (selectedBalanceRange === "₹0 - ₹1 Lakh") return amount <= 100000;

    if (selectedBalanceRange === "₹1 Lakh - ₹5 Lakh")
      return amount > 100000 && amount <= 500000;

    if (selectedBalanceRange === "₹5 Lakh - ₹25 Lakh")
      return amount > 500000 && amount <= 2500000;

    if (selectedBalanceRange === "₹25 Lakh & Above")
      return amount > 2500000;

    return true;
  };
  
  const filtered = data
    .filter((item) =>
      item.vendor.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter((item) => matchDateRange(item.date))
    .filter((item) => matchAmountRange(item.repayment))
    .filter((item) => matchBalanceRange(item.balance));

  const sorted = [...filtered].sort((a, b) => {

    if (sortConfig.key === "date") {
      return sortConfig.order === "asc"
        ? parseDate(a.date) - parseDate(b.date)
        : parseDate(b.date) - parseDate(a.date);
    }

    if (sortConfig.key === "vendor") {
      return sortConfig.order === "asc"
        ? a.vendor.localeCompare(b.vendor)
        : b.vendor.localeCompare(a.vendor);
    }

    if (sortConfig.key === "repayment") {
      return sortConfig.order === "asc"
        ? a.repayment - b.repayment
        : b.repayment - a.repayment;
    }

    if (sortConfig.key === "balance") {
      return sortConfig.order === "asc"
        ? a.balance - b.balance
        : b.balance - a.balance;
    }

    return 0;
  });

  const getTextColor = (value) => (value ? "#ffffff" : "#aaaaaa");

  // PAGINATION
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(15);
  const totalItems = sorted.length;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const currentData = sorted.slice(startIndex, endIndex);

  useEffect(() => {
    const handleClickOutside = (event) => {
      const isInsideDropdown = dropdownRef.current?.contains(event.target);
      const isDatePicker = event.target.closest(".react-datepicker");

      if (!isInsideDropdown && !isDatePicker) {
        closeAllDropdowns();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  
  useEffect(() => {
    if (fromDate && toDate) {
      closeAllDropdowns();
    }
  }, [fromDate, toDate]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedRange, selectedBalanceRange, fromDate, toDate, searchTerm]);

  return (
    <div className="rd-table-card">

      {/* TABLE + PAGINATION */}
      <div className="page-wrapper">
        <div className="vendor-table-container">
          <div className="page-wrapper">

            <div className="si-table-scroll-outer">
              <div className="si-table-card" ref={dropdownRef}>
                <div className="si-table-inner">
                  <table className="rd-table">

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
                              Vendor Name
                              <img
                                src={SortIcon}
                                onClick={() => toggleSort("vendor")}
                                className={`sort-img ${sortConfig.key === "vendor" ? sortConfig.order : ""
                                  }`}
                                style={{ cursor: "pointer" }}
                              />
                            </span>

                            <div className="filter-input-wrapper">
                              <img src={SearchIcon} className="filter-icon" />
                              <input
                                className="table-filter"
                                placeholder="Search"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                onClick={(e) => e.stopPropagation()}
                              />
                            </div>

                          </div>
                        </th>

                        <th>
                          <div className="th-content">
                            <span className="th-label">
                              Repayment Date
                              <img
                                src={SortIcon}
                                className={`sort-img ${sortConfig.key === "date" ? sortConfig.order : ""
                                  }`}
                                onClick={() => toggleSort("date")}
                                style={{ cursor: "pointer" }}
                              />
                            </span>

                            <div className="investment-dropdown">
                              <div
                                className="dropdown-selected"
                                onClick={(e) => {
                                  e.stopPropagation();

                                  if (dateOpen) {
                                    setDateOpen(false);
                                  } else {
                                    closeAllDropdowns();
                                    setDateOpen(true);
                                  }
                                }}
                              >
                                <span style={{ color: getTextColor(fromDate && toDate), margin: "0" }}>
                                  {fromDate && toDate
                                    ? `${formatDate(fromDate)} ⇄ ${formatDate(toDate)}`
                                    : "Select Date"}
                                </span>
                                <span>⌄</span>
                              </div>

                              {dateOpen && (
                                <div className="investment-popup" onClick={(e) => e.stopPropagation()}>
                                  <DatePicker
                                    selected={fromDate}
                                    onChange={(date) => setFromDate(date)}
                                    placeholderText="From Date"
                                    dateFormat="dd/MM/yyyy"
                                    className="date-input"
                                    portalId="root-portal"
                                  />

                                  <DatePicker
                                    selected={toDate}
                                    onChange={(date) => setToDate(date)}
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
                            <span>Total Net Repayment Amount</span>

                            <div className="investment-dropdown">
                              <div
                                className="dropdown-selected"
                                onClick={(e) => {
                                  e.stopPropagation();

                                  if (amountOpen) {
                                    setAmountOpen(false);
                                  } else {
                                    closeAllDropdowns();
                                    setAmountOpen(true);
                                  }
                                }}
                              >
                                <span style={{ color: getTextColor(selectedRange), margin: "0" }}>
                                  {selectedRange || "Select Range"}
                                </span>
                                <span>⌄</span>
                              </div>

                              {amountOpen && (
                                <div className="investment-popup" onClick={(e) => e.stopPropagation()}>
                                  {["₹0 - ₹1 Lakh", "₹1 Lakh - ₹5 Lakh", "₹5 Lakh - ₹25 Lakh"].map(
                                    (range) => (
                                      <div
                                        key={range}
                                        className={`investment-item ${selectedRange === range ? "active" : ""
                                          }`}
                                        onClick={() => {
                                          setSelectedRange(range);
                                          setAmountOpen(false);
                                          setCurrentPage(1);
                                        }}
                                      >
                                        {range}
                                      </div>
                                    )
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                        </th>

                        <th>
                          <div className="th-content">
                            <span className="th-label">
                              Vendor Wallet Balance
                              <img
                                src={SortIcon}
                                className={`sort-img ${sortConfig.key === "balance" ? sortConfig.order : ""}`}
                                onClick={() => toggleSort("balance")}
                                style={{ cursor: "pointer" }}
                              />
                            </span>

                            <div className="investment-dropdown">
                              <div
                                className="dropdown-selected"
                                onClick={(e) => {
                                  e.stopPropagation();

                                  if (balanceOpen) {
                                    setBalanceOpen(false);
                                  } else {
                                    closeAllDropdowns();
                                    setBalanceOpen(true);
                                  }
                                }}
                              >
                                <span style={{ color: getTextColor(selectedBalanceRange), margin: "0" }}>
                                  {selectedBalanceRange || "Select Range"}
                                </span>
                                <span>⌄</span>
                              </div>

                              {balanceOpen && (
                                <div className="investment-popup" onClick={(e) => e.stopPropagation()}>
                                  {[
                                    "₹0 - ₹1 Lakh",
                                    "₹1 Lakh - ₹5 Lakh",
                                    "₹5 Lakh - ₹25 Lakh",
                                    "₹25 Lakh & Above",
                                  ].map((range) => (
                                    <div
                                      key={range}
                                      className={`investment-item ${selectedBalanceRange === range ? "active" : ""
                                        }`}
                                      onClick={() => {
                                        setSelectedBalanceRange(range);
                                        setBalanceOpen(false);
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

                        <th>
                          <div className="th-content">
                            <span>Action</span>
                          </div>
                        </th>

                      </tr>
                    </thead>

                    <tbody>
                      {currentData.map((item, index) => (
                        <tr key={item.id} className={item.isAssured ? "rd-row-assured" : ""}>

                          <td>{String(startIndex + index + 1).padStart(2, "0")}</td>

                          <td style={{ cursor: "pointer" }} onClick={() => navigate("/payout/repayment/past/detail")}>{item.vendor}</td>

                          <td>{item.date}</td>

                          <td>₹{item.repayment.toLocaleString()}</td>

                          <td>₹{item.balance.toLocaleString()}</td>

                          <td>
                            <span
                              className={item.isAssured ? "action-icon-assured" : "action-icon"}
                              style={{ cursor: "pointer", fontSize: "20px" }}
                              onClick={() => navigate("/payout/repayment/past/detail")}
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
                      setCurrentPage((p) => (p < Math.ceil(totalItems / itemsPerPage) ? p + 1 : p))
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

export default PastRepayment;
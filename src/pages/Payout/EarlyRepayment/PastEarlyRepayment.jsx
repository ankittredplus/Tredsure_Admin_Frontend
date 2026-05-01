import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import SortIcon from "@assets/images/sort.png";
import SearchIcon from "@assets/images/search.png";

const PastEarlyRepayment = () => {
  const navigate = useNavigate();
  const dropdownRef = useRef(null);
  const data = [
    {
      id: 1,
      vendor: "Shanghai Electric India Private Limited",
      date: "03/11/2025",
      repayment: 1012052.56,
      earlyDays: 5,
      isAssured: true,
    },
    {
      id: 2,
      vendor: "Tata Power Renewable Energy Ltd",
      date: "15/10/2025",
      repayment: 850000.75,
      earlyDays: 10,
      isAssured: false,
    },
    {
      id: 3,
      vendor: "Adani Green Energy Limited",
      date: "21/09/2025",
      repayment: 1205000.00,
      earlyDays: 20,
      isAssured: true,
    },
    {
      id: 4,
      vendor: "Larsen & Toubro Limited",
      date: "05/08/2025",
      repayment: 675300.90,
      earlyDays: 30,
      isAssured: false,
    },
    {
      id: 5,
      vendor: "Reliance Industries Limited",
      date: "12/07/2025",
      repayment: 1500000.00,
      earlyDays: 35,
      isAssured: true,
    },
    {
      id: 6,
      vendor: "NTPC Limited",
      date: "30/06/2025",
      repayment: 920450.60,
      earlyDays: 40,
      isAssured: false,
    },
    {
      id: 7,
      vendor: "JSW Steel Limited",
      date: "18/05/2025",
      repayment: 780000.25,
      earlyDays: 45,
      isAssured: true,
    },
    {
      id: 8,
      vendor: "Vedanta Limited",
      date: "25/04/2025",
      repayment: 640300.80,
      earlyDays: 50,
      isAssured: false,
    },
    {
      id: 9,
      vendor: "Hindustan Unilever Limited",
      date: "10/03/2025",
      repayment: 550000.00,
      earlyDays: 60,
      isAssured: true,
    },
    {
      id: 10,
      vendor: "Infosys Limited",
      date: "28/02/2025",
      repayment: 980000.40,
      earlyDays: 70,
      isAssured: false,
    },
    {
      id: 11,
      vendor: "Wipro Limited",
      date: "14/01/2025",
      repayment: 430000.60,
      earlyDays: 80,
      isAssured: true,
    },
    {
      id: 12,
      vendor: "HCL Technologies Limited",
      date: "22/12/2024",
      repayment: 720000.00,
      earlyDays: 90,
      isAssured: false,
    },
    {
      id: 13,
      vendor: "Mahindra & Mahindra Limited",
      date: "09/11/2024",
      repayment: 810000.75,
      earlyDays: 100,
      isAssured: true,
    },
    {
      id: 14,
      vendor: "Bharat Petroleum Corporation Limited",
      date: "01/10/2024",
      repayment: 660000.30,
      earlyDays: 110,
      isAssured: false,
    },
    {
      id: 15,
      vendor: "Oil and Natural Gas Corporation",
      date: "17/09/2024",
      repayment: 1100000.00,
      earlyDays: 120,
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
    if (selectedRange === "₹1 Lakh - ₹5 Lakh") return amount <= 500000;
    if (selectedRange === "₹5 Lakh - ₹25 Lakh") return amount <= 2500000;

    return true;
  };

  const matchEarlyDaysRange = (days) => {
    if (!selectedBalanceRange) return true;

    if (selectedBalanceRange === "0 - 10") return days <= 10;
    if (selectedBalanceRange === "10 - 30") return days > 10 && days <= 30;
    if (selectedBalanceRange === "30 - 60") return days > 30 && days <= 60;
    if (selectedBalanceRange === "60+") return days > 60;

    return true;
  };

  const filtered = data
    .filter((item) =>
      item.vendor.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter((item) => matchDateRange(item.date))
    .filter((item) => matchAmountRange(item.repayment))
    .filter((item) => matchEarlyDaysRange(item.earlyDays));

  const sorted = [...filtered].sort((a, b) => {

    if (sortConfig.key === "date") {
      return sortConfig.order === "asc"
        ? parseDate(a.date) - parseDate(b.date)
        : parseDate(b.date) - parseDate(a.date);
    }

    if (sortConfig.key === "repayment") {
      return sortConfig.order === "asc"
        ? a.repayment - b.repayment
        : b.repayment - a.repayment;
    }

    if (sortConfig.key === "earlyDays") {
      return sortConfig.order === "asc"
        ? a.earlyDays - b.earlyDays
        : b.earlyDays - a.earlyDays;
    }

    if (sortConfig.key === "vendor") {
      return sortConfig.order === "asc"
        ? a.vendor.localeCompare(b.vendor)
        : b.vendor.localeCompare(a.vendor);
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
                          <div className="sortable" >
                            <span className="th-label">
                              Invested Amount
                              <img
                                src={SortIcon}
                                className={`sort-img ${sortConfig.key === "repayment" ? sortConfig.order : ""
                                  }`}
                                onClick={() => toggleSort("repayment")}
                              />
                            </span>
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

                        <th className="sortable" >
                          <div className="th-content">

                            <span className="th-label">
                              Early Repaid Days
                              <img
                                src={SortIcon}
                                className={`sort-img ${sortConfig.key === "earlyDays" ? sortConfig.order : ""
                                  }`}
                                onClick={() => toggleSort("earlyDays")}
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
                                    "0 - 10",
                                    "10 - 30",
                                    "30 - 60",
                                    "60+",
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
                            <span className="th-label" >
                              Early Requested Date
                              <img
                                src={SortIcon}
                                className={`sort-img ${sortConfig.key === "date" ? sortConfig.order : ""
                                  }`}
                                style={{ cursor: "pointer" }}
                                onClick={() => toggleSort("date")}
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
                            <span>Action</span>
                          </div>
                        </th>

                      </tr>
                    </thead>

                    <tbody>
                      {currentData.map((item, index) => (
                        <tr key={item.id} className={item.isAssured ? "rd-row-assured" : ""}>

                          <td>{String(startIndex + index + 1).padStart(2, "0")}</td>

                          <td style={{ cursor: "pointer" }}
                            onClick={() => navigate("/payout/earlyrepayment/past/detail")}>{item.vendor}</td>

                          <td>₹{item.repayment.toLocaleString()}</td>

                          <td>{item.earlyDays}</td>

                          <td>{item.date}</td>

                          <td>
                            <span
                              className={item.isAssured ? "action-icon-assured" : "action-icon"}
                              style={{ cursor: "pointer", fontSize: "20px" }}
                              onClick={() => navigate("/payout/earlyrepayment/past/detail")}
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

export default PastEarlyRepayment;
import "@pages/Investor/StandardInvestor/StandardInvestor.css";
import "./TransactionLedger.css";
import { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import ReusableDropdown from "@components/common/ReusableDropdown/ReusableDropdown";
import SearchIcon from "@assets/images/search.png";
import SortIcon from "@assets/images/sort.png";

const TransactionLedger = () => {
  const [txnIdFilter, setTxnIdFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [fromDate, setFromDate] = useState(new Date(2025, 4, 1));
  const [toDate, setToDate] = useState(new Date(2025, 4, 30));
  const [sortOrder, setSortOrder] = useState("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(15);
  const [fromPartyFilter, setFromPartyFilter] = useState("");
  const [toPartyFilter, setToPartyFilter] = useState("");
  const [statusFilter] = useState("");
  const [amountDropdownOpen, setAmountDropdownOpen] = useState(false);
  const [selectedAmountRange, setSelectedAmountRange] = useState("");
  const [transactionTypeFilter, setTransactionTypeFilter] = useState([]);

  const getTextColor = (value) => (value ? "#ffffff" : "#aaaaaa");

  const toggleSort = () => {
    setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
  };

  const transactionTypes = [
    { label: "All", value: "All" },
    { label: "Credit", value: "Credit" },
    { label: "Withdraw", value: "Withdraw" },
    { label: "Investment", value: "Investment" },
    { label: "Repayment", value: "Repayment" },
    { label: "Early Repayment", value: "Early Repayment" },
    { label: "Platform Fees", value: "Platform Fees" },
    { label: "Referral Commission", value: "Referral Commission" },
  ];

  const transactions = [
    { srNo: "01", txnId: "TXN123456", date: "29-05-2025 03:45 PM", from: "Nimesh Solanki", to: "Bhadukiya Polyfil", type: "Credit", amount: "₹1.70", status: "Success" },
    { srNo: "02", txnId: "TXN123457", date: "30-05-2025 11:20 AM", from: "Rahul Mehta", to: "ABC Pvt Ltd", type: "Withdraw", amount: "₹5,40,000.00", status: "Pending" },
    { srNo: "03", txnId: "TXN123458", date: "01-06-2025 01:10 PM", from: "Amit Shah", to: "XYZ Ltd", type: "Credit", amount: "₹8,75,000.50", status: "Refunded" },
    { srNo: "04", txnId: "TXN123459", date: "02-06-2025 04:00 PM", from: "Priya Jain", to: "Tech Corp", type: "Withdraw", amount: "₹3,20,000.00", status: "Failed" },
    { srNo: "05", txnId: "TXN123460", date: "03-06-2025 09:30 AM", from: "Karan Patel", to: "FinServe", type: "Credit", amount: "₹15,00,000.00", status: "Refunded" },
    { srNo: "06", txnId: "TXN123461", date: "04-06-2025 02:45 PM", from: "Neha Kapoor", to: "Alpha Ltd", type: "Withdraw", amount: "₹6,75,000.25", status: "Pending" },
    { srNo: "07", txnId: "TXN123462", date: "05-06-2025 06:15 PM", from: "Rohit Sharma", to: "Beta Pvt Ltd", type: "Credit", amount: "₹9,90,000.00", status: "Cancelled" },
    { srNo: "08", txnId: "TXN123463", date: "06-06-2025 12:00 PM", from: "Anjali Verma", to: "Gamma Ltd", type: "Withdraw", amount: "₹4,10,000.75", status: "Failed" },
    { srNo: "09", txnId: "TXN123464", date: "07-06-2025 03:30 PM", from: "Vikas Gupta", to: "Delta Corp", type: "Credit", amount: "₹7,80,000.00", status: "Success" },
    { srNo: "10", txnId: "TXN123465", date: "08-06-2025 10:50 AM", from: "Sneha Iyer", to: "Omega Ltd", type: "Withdraw", amount: "₹2,50,000.00", status: "Pending" },
    { srNo: "11", txnId: "TXN123466", date: "09-06-2025 05:40 PM", from: "Arjun Reddy", to: "Sigma Pvt Ltd", type: "Credit", amount: "₹11,30,000.00", status: "Cancelled" },
    { srNo: "12", txnId: "TXN123467", date: "10-06-2025 08:20 AM", from: "Meera Joshi", to: "Zeta Ltd", type: "Withdraw", amount: "₹1,90,000.00", status: "Failed" },
    { srNo: "13", txnId: "TXN123468", date: "11-06-2025 07:10 PM", from: "Suresh Yadav", to: "Theta Ltd", type: "Credit", amount: "₹13,75,000.00", status: "Success" },
    { srNo: "14", txnId: "TXN123469", date: "12-06-2025 01:00 PM", from: "Kavita Shah", to: "Lambda Corp", type: "Withdraw", amount: "₹3,75,000.00", status: "On-Hold" },
    { srNo: "15", txnId: "TXN123470", date: "13-06-2025 11:11 AM", from: "Deepak Choudhary", to: "Epsilon Ltd", type: "Credit", amount: "₹6,60,000.00", status: "On-Hold" },
  ];

  const getNumericValue = (value) => {
    return parseFloat(value.replace(/[₹,]/g, ""));
  };

  const matchAmountRange = (amount) => {
    if (!selectedAmountRange) return true;

    const value = getNumericValue(amount);

    switch (selectedAmountRange) {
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
  const filteredData = transactions.filter(
    (t) =>
      t.txnId.toLowerCase().includes(txnIdFilter.toLowerCase()) &&
      t.date.toLowerCase().includes(dateFilter.toLowerCase()) &&
      t.from.toLowerCase().includes(fromPartyFilter.toLowerCase()) &&
      t.to.toLowerCase().includes(toPartyFilter.toLowerCase()) &&
      (
        transactionTypeFilter.length === 0 ||
        transactionTypeFilter.includes("All") ||
        transactionTypeFilter.includes(t.type)
      ) &&
      matchAmountRange(t.amount) &&
      (!statusFilter || t.status === statusFilter)
  );

  const parseDate = (dateStr) => {
    const [datePart, timePart, meridian] = dateStr.split(" ");
    const [day, month, year] = datePart.split("-");
    return new Date(`${year}-${month}-${day} ${timePart} ${meridian}`);
  };

  const sortedData = [...filteredData].sort((a, b) =>
    sortOrder === "asc"
      ? parseDate(a.date) - parseDate(b.date)
      : parseDate(b.date) - parseDate(a.date)
  );

  const totalItems = sortedData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const paginatedData = sortedData.slice(startIndex, endIndex);

  useEffect(() => {
    setCurrentPage(1);
  }, [
    txnIdFilter,
    dateFilter,
    fromPartyFilter,
    toPartyFilter,
    transactionTypeFilter,
    statusFilter,
    selectedAmountRange
  ]);

  const amountRanges = [
    "₹0 - ₹1 Lakh",
    "₹1 Lakh - ₹5 Lakh",
    "₹5 Lakh - ₹25 Lakh",
    "₹25 Lakh - ₹1 Crore",
    "₹1 Crore - ₹10 Crore",
    "₹10 Crore & Above"
  ];

  return (
    <div className="standard-investor-page transaction-ledger-page">
      {/* HEADER */}
      <div className="si-header">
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
              </div>
            </div>

          </div>
        </div>
        <div className="si-left">
          <div className="cancel-btn">
            <span>Download Excel</span>
          </div>
        </div>
      </div>

      <div className="page-wrapper">
        <div className="vendor-table-container">
          <div className="page-wrapper">
            <div className="si-table-scroll-outer">
              <div className="si-table-card">
                <table>
                  <thead>
                    <tr className="th-row">
                      <th><div className="th-content"><span>Sr no.</span></div></th>

                      <th>
                        <div className="th-content">
                          <span>Transaction ID</span>
                          <div className="filter-input-wrapper">
                            <img src={SearchIcon} className="filter-icon" />
                            <input
                              className="table-filter"
                              placeholder="Search"
                              value={txnIdFilter}
                              onChange={(e) => setTxnIdFilter(e.target.value)}
                            />
                          </div>
                        </div>
                      </th>

                      <th className="sortable" >
                        <div className="th-content">

                          {/* TOP: label + sort */}
                          <span className="th-label">
                            Date & Time
                            <img src={SortIcon} className={`sort-img ${sortOrder}`} onClick={toggleSort} />
                          </span>

                          {/* FILTER */}
                          <div className="filter-input-wrapper">
                            <img src={SearchIcon} className="filter-icon" />
                            <input
                              className="table-filter"
                              placeholder="Search"
                              value={dateFilter}
                              onChange={(e) => setDateFilter(e.target.value)}
                            />
                          </div>

                        </div>
                      </th>

                      <th>
                        <div className="th-content">
                          <span>From Party</span>
                          <div className="filter-input-wrapper">
                            <img src={SearchIcon} className="filter-icon" />
                            <input
                              className="table-filter"
                              placeholder="Search"
                              value={fromPartyFilter}
                              onChange={(e) => setFromPartyFilter(e.target.value)}
                            />
                          </div>
                        </div>
                      </th>

                      <th>
                        <div className="th-content">
                          <span>To Party</span>
                          <div className="filter-input-wrapper">
                            <img src={SearchIcon} className="filter-icon" />
                            <input
                              className="table-filter"
                              placeholder="Search"
                              value={toPartyFilter}
                              onChange={(e) => setToPartyFilter(e.target.value)}
                            />
                          </div>
                        </div>
                      </th>

                      <th>
                        <div className="th-content">
                          <span>Transaction Type</span>
                          <ReusableDropdown
                            value={transactionTypeFilter}
                            options={transactionTypes}
                            onChange={setTransactionTypeFilter}
                            placeholder="Select Type"
                            isMulti={true}
                            className="table-dropdown"
                          />
                        </div>
                      </th>

                      <th>
                        <div className="th-content">
                          <span className="column-title" style={{ color: "#ffffff" }}>Amount</span>

                          <div className="investment-dropdown">
                            <div
                              className="dropdown-selected"
                              onClick={(e) => {
                                e.stopPropagation();

                                if (amountDropdownOpen) {
                                  setAmountDropdownOpen(false);
                                } else {
                                  setAmountDropdownOpen(true);
                                }
                              }}
                            >
                              <span style={{ color: getTextColor(selectedAmountRange), margin: "0" }}>
                                {selectedAmountRange || "Select Range"}
                              </span>
                              <span className={`arrow ${amountDropdownOpen ? "rotate" : ""}`}>
                                ⌄
                              </span>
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
                          <span>Status</span>
                        </div>
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {paginatedData.map((item, i) => (
                      <tr key={i}>
                        <td>{startIndex + i + 1}</td>
                        <td>{item.txnId}</td>
                        <td>{item.date}</td>
                        <td>{item.from}</td>
                        <td>{item.to}</td>
                        <td>{item.type}</td>
                        <td>{item.amount}</td>
                        <td className={`status ${item.status.toLowerCase().replace(" ", "-")}`}>
                          {item.status}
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
                  <button className="page-btn" onClick={() => setCurrentPage(1)}>«</button>

                  <button
                    className="page-btn"
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  >
                    ‹
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => (
                    <button
                      key={i}
                      className={`page-btn ${currentPage === i + 1 ? "active" : ""}`}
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
                  >
                    ›
                  </button>

                  <button
                    className="page-btn"
                    onClick={() =>
                      setCurrentPage(Math.ceil(totalItems / itemsPerPage))
                    }
                  >
                    »
                  </button>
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

export default TransactionLedger;
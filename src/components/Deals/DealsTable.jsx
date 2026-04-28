import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import SearchIcon from "../../assets/images/search.png";
import SortIcon from "../../assets/images/sort.png";
import DealRow from "./DealRow";

const DealsTable = ({ data, type }) => {
  const navigate = useNavigate();

  // ================= STATE =================
  const [tableData, setTableData] = useState(data);
  const [nameFilter, setNameFilter] = useState("");
  const [sortConfig, setSortConfig] = useState({
    key: "dateOfDeal",
    order: "asc",
  });

  const [fromDate, setFromDate] = useState(new Date(2025, 0, 1));
  const [toDate, setToDate] = useState(new Date(2025, 11, 31));

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(15);

  const [amountDropdownOpen, setAmountDropdownOpen] = useState(false);
  const [selectedAmountRange, setSelectedAmountRange] = useState("");
  const [unsoldDropdownOpen, setUnsoldDropdownOpen] = useState(false);
  const [selectedUnsoldRange, setSelectedUnsoldRange] = useState("");

  const [soldDropdownOpen, setSoldDropdownOpen] = useState(false);
  const [selectedSoldRange, setSelectedSoldRange] = useState("");

  const [dealDateOpen, setDealDateOpen] = useState(false);
  const [repaymentOpen, setRepaymentOpen] = useState(false);

  const [dealFrom, setDealFrom] = useState(null);
  const [dealTo, setDealTo] = useState(null);

  const [repayFrom, setRepayFrom] = useState(null);
  const [repayTo, setRepayTo] = useState(null);

  const [grossIntRange, setGrossIntRange] = useState("");
  const [netIntRange, setNetIntRange] = useState("");
  const [referredRange, setReferredRange] = useState("");
  const [platformFeeRange, setPlatformFeeRange] = useState("");

  const [disbursalFrom, setDisbursalFrom] = useState(null);
  const [disbursalTo, setDisbursalTo] = useState(null);
  const [expiryOpen, setExpiryOpen] = useState(false);
  const [expiryFrom, setExpiryFrom] = useState(null);
  const [expiryTo, setExpiryTo] = useState(null);

  // ================= HELPERS =================

  const formatDate = (date) => {
    if (!date) return "Select Date";
    return date.toLocaleDateString("en-GB");
  };

  const matchDateRange = (dateStr, from, to) => {
    if (!dateStr) return true;

    const d = parseDate(dateStr);

    if (from && d < from) return false;
    if (to && d > to) return false;

    return true;
  };
  const toggleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      order: prev.key === key && prev.order === "asc" ? "desc" : "asc",
    }));
    setCurrentPage(1);
  };

  const getNumeric = (val) => {
    if (typeof val === "number") return val;
    if (!val) return 0;

    return parseFloat(val.toString().replace(/[₹,]/g, ""));
  };

  const matchRange = (amount, range) => {
    if (!range) return true;

    const value = getNumeric(amount);

    switch (range) {
      case "₹0 - ₹1 Lakh":
        return value <= 100000;

      case "₹1 Lakh - ₹5 Lakh":
        return value > 100000 && value <= 500000;

      case "₹5 Lakh - ₹25 Lakh":
        return value > 500000 && value <= 2500000;

      case "₹25 Lakh - ₹1 Crore":
        return value > 2500000 && value <= 10000000;

      case "₹1 Crore & Above":
        return value > 10000000;

      default:
        return true;
    }
  };
  const parseDate = (dateStr) => {
    if (!dateStr) return null;
    return new Date(dateStr.split("/").reverse().join("-"));
  };
  const matchDate = (dateStr) => {
    const d = parseDate(dateStr);
    if (!d) return false;

    return d >= fromDate && d <= toDate;
  };
  const filtered = tableData.filter((d) => {
    return (
      d.name.toLowerCase().includes(nameFilter.toLowerCase()) &&

      // COMMON
      matchDate(d.dateOfDeal) &&
      matchDateRange(d.dateOfDeal, dealFrom, dealTo) &&

      // PRESENT
      (type !== "present" ||
        (matchRange(d.dealAmount, selectedAmountRange) &&
          matchRange(d.unsoldAmount || 0, selectedUnsoldRange) &&
          matchRange(d.soldAmount || 0, selectedSoldRange) &&
          matchDateRange(d.repaymentDate, repayFrom, repayTo))) &&

      // PAST
      (type !== "past" ||
        (matchRange(d.investedAmount, selectedAmountRange) &&
          matchRange(d.referralAmount, selectedAmountRange) &&
          matchRange(d.tdsAmount, selectedAmountRange))) &&

      // FUTURE
      (type !== "future" ||
        (matchRange(d.dealAmount, selectedAmountRange) &&
          matchDateRange(d.expiryDate, expiryFrom, expiryTo)))
    );
  });
  const sorted = [...filtered].sort((a, b) => {
    let valA, valB;

    if (sortConfig.key === "dateOfDeal") {
      valA = parseDate(a.dateOfDeal);
      valB = parseDate(b.dateOfDeal);
    } else if (sortConfig.key === "repayment") {
      valA = parseDate(a.repaymentDate);
      valB = parseDate(b.repaymentDate);
    }

    if (!valA || !valB) return 0;

    return sortConfig.order === "asc" ? valA - valB : valB - valA;
  });


  // ================= PAGINATION =================
  const totalItems = sorted.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const paginated = sorted.slice(startIndex, endIndex);

  const amountRanges = [
    "₹0 - ₹1 Lakh",
    "₹1 Lakh - ₹5 Lakh",
    "₹5 Lakh - ₹25 Lakh",
    "₹25 Lakh - ₹1 Crore",
    "₹1 Crore & Above",
  ];
  useEffect(() => {
    if (dealFrom && dealTo) {
      setDealDateOpen(false);
    }
  }, [dealFrom, dealTo]);
  useEffect(() => {
    if (repayFrom && repayTo) {
      setRepaymentOpen(false);
    }
  }, [repayFrom, repayTo]);
  const handleDelete = (id) => {
    setTableData((prev) => prev.filter((item) => item.id !== id));
  };
  useEffect(() => {
    setTableData(data);
  }, [data]);
  useEffect(() => {
    setCurrentPage(1);
  }, [
    nameFilter,
    selectedAmountRange,
    selectedUnsoldRange,
    selectedSoldRange,
    dealFrom,
    dealTo,
    repayFrom,
    repayTo,
    expiryFrom,
    expiryTo,
  ]);


  return (
    <>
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
                          <span>Name</span>
                          <div className="filter-input-wrapper">
                            <img src={SearchIcon} className="filter-icon" />
                            <input
                              className="table-filter"
                              placeholder="Search..."
                              value={nameFilter}
                              onChange={(e) => setNameFilter(e.target.value)}
                            />
                          </div>
                        </div>
                      </th>

                      <th className="sortable" onClick={() => toggleSort("dateOfDeal")}>
                        <div className="th-content">

                          {/* TOP: LABEL + SORT */}
                          <span className="th-label">
                            Date of Deal
                            <img
                              src={SortIcon}
                              alt="sort"
                              className={`sort-img ${sortConfig.key === "dateOfDeal" ? sortConfig.order : ""
                                }`}
                            />
                          </span>

                          {/* 🔥 NEW: DATE RANGE DROPDOWN */}
                          <div className="investment-dropdown">
                            <div
                              className="dropdown-selected"
                              onClick={(e) => {
                                e.stopPropagation();
                                setDealDateOpen((p) => !p);
                                setRepaymentOpen(false);
                              }}
                            >
                              {dealFrom && dealTo
                                ? `${formatDate(dealFrom)} ⇄ ${formatDate(dealTo)}`
                                : "Select Date"}
                              <span className="arrow">⌄</span>
                            </div>

                            {dealDateOpen && (
                              <div className="investment-popup">

                                <DatePicker
                                  selected={dealFrom}
                                  onChange={(date) => setDealFrom(date)}
                                  selectsStart
                                  startDate={dealFrom}
                                  endDate={dealTo}
                                  placeholderText="From Date"
                                  dateFormat="dd/MM/yyyy"
                                  className="date-input"
                                />

                                <DatePicker
                                  selected={dealTo}
                                  onChange={(date) => setDealTo(date)}
                                  selectsEnd
                                  startDate={dealFrom}
                                  endDate={dealTo}
                                  minDate={dealFrom}
                                  placeholderText="To Date"
                                  dateFormat="dd/MM/yyyy"
                                  className="date-input"
                                />

                              </div>
                            )}
                          </div>

                        </div>
                      </th>
                      {type === "present" && (
                        <>
                          <th>
                            <div className="th-content">
                              <span className="column-title">Deal Amount</span>

                              <div className="investment-dropdown">
                                <div
                                  className="dropdown-selected"
                                  onClick={() => setAmountDropdownOpen((p) => !p)}
                                >
                                  {selectedAmountRange || "Select Range"}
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
                              <span className="column-title">Unsold Amount</span>

                              <div className="investment-dropdown">
                                <div
                                  className="dropdown-selected"
                                  onClick={() => setUnsoldDropdownOpen((p) => !p)}
                                >
                                  {selectedUnsoldRange || "Select Range"}
                                  <span className="arrow">⌄</span>
                                </div>

                                {unsoldDropdownOpen && (
                                  <div className="investment-popup">
                                    {amountRanges.map((range) => (
                                      <div
                                        key={range}
                                        className={`investment-item ${selectedUnsoldRange === range ? "active" : ""
                                          }`}
                                        onClick={() => {
                                          setSelectedUnsoldRange(range);
                                          setUnsoldDropdownOpen(false);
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
                              <span className="column-title">Sold Amount</span>

                              <div className="investment-dropdown">
                                <div
                                  className="dropdown-selected"
                                  onClick={() => setSoldDropdownOpen((p) => !p)}
                                >
                                  {selectedSoldRange || "Select Range"}
                                  <span className="arrow">⌄</span>
                                </div>

                                {soldDropdownOpen && (
                                  <div className="investment-popup">
                                    {amountRanges.map((range) => (
                                      <div
                                        key={range}
                                        className={`investment-item ${selectedSoldRange === range ? "active" : ""
                                          }`}
                                        onClick={() => {
                                          setSelectedSoldRange(range);
                                          setSoldDropdownOpen(false);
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
                          <th className="sortable" onClick={() => toggleSort("repayment")}>
                            <div className="th-content">

                              <span className="th-label">
                                Repayment
                                <img
                                  src={SortIcon}
                                  alt="sort"
                                  className={`sort-img ${sortConfig.key === "repayment" ? sortConfig.order : ""
                                    }`}
                                />
                              </span>

                              <div className="investment-dropdown">
                                <div
                                  className="dropdown-selected"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setRepaymentOpen((p) => !p);
                                    setDealDateOpen(false);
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
                          <th><div className="th-content"><span>Investor</span></div></th>
                          <th><div className="th-content"><span>Expiry Days</span></div></th>
                          <th><div className="th-content"><span>Deal Days</span></div></th>
                          <th><div className="th-content"><span>Action</span></div></th>
                        </>
                      )}

                      {type === "past" && (
                        <>
                          <th><div className="th-content"><span>Disbursal Date</span></div></th>
                          <th><div className="th-content"><span>Invested amount</span></div></th>
                          <th><div className="th-content"><span>Investors</span></div></th>
                          <th><div className="th-content"><span>Referral Amount</span></div></th>
                          <th><div className="th-content"><span>TDS Amount</span></div></th>
                          <th><div className="th-content"><span>Net profit</span></div></th>
                          <th><div className="th-content"><span>Platform Fees</span></div></th>
                          <th><div className="th-content"><span>Action</span></div></th>
                        </>
                      )}

                      {type === "future" && (
                        <>
                          <th>
                            <div className="th-content">
                              <span className="column-title">Deal Amount</span>

                              <div className="investment-dropdown">
                                <div
                                  className="dropdown-selected"
                                  onClick={() => setAmountDropdownOpen((p) => !p)}
                                >
                                  {selectedAmountRange || "Select Range"}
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

                          <th><div className="th-content"><span>Gross Int.</span></div></th>
                          <th><div className="th-content"><span>Net Int.</span></div></th>
                          <th><div className="th-content"><span>Referred</span></div></th>
                          <th><div className="th-content"><span>Platform Fees</span></div></th>
                          <th className="sortable" onClick={() => toggleSort("repayment")}>
                            <div className="th-content">

                              <span className="th-label">
                                Repayment
                                <img
                                  src={SortIcon}
                                  alt="sort"
                                  className={`sort-img ${sortConfig.key === "repayment" ? sortConfig.order : ""
                                    }`}
                                />
                              </span>

                              <div className="investment-dropdown">
                                <div
                                  className="dropdown-selected"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setRepaymentOpen((p) => !p);
                                    setDealDateOpen(false);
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

                          <th className="sortable" onClick={() => toggleSort("expiryDate")}>
                            <div className="th-content">

                              {/* TOP: LABEL + SORT */}
                              <span className="th-label">
                                Expiry Date
                                <img
                                  src={SortIcon}
                                  alt="sort"
                                  className={`sort-img ${sortConfig.key === "expiryDate" ? sortConfig.order : ""
                                    }`}
                                />
                              </span>

                              {/* 🔥 DATE RANGE DROPDOWN */}
                              <div className="investment-dropdown">
                                <div
                                  className="dropdown-selected"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setExpiryOpen((p) => !p);
                                    setDealDateOpen(false);
                                    setRepaymentOpen(false);
                                  }}
                                >
                                  {expiryFrom && expiryTo
                                    ? `${formatDate(expiryFrom)} ⇄ ${formatDate(expiryTo)}`
                                    : "Select Date"}
                                  <span className="arrow">⌄</span>
                                </div>

                                {expiryOpen && (
                                  <div className="investment-popup">

                                    <DatePicker
                                      selected={expiryFrom}
                                      onChange={(date) => setExpiryFrom(date)}
                                      selectsStart
                                      startDate={expiryFrom}
                                      endDate={expiryTo}
                                      placeholderText="From Date"
                                      dateFormat="dd/MM/yyyy"
                                      className="date-input"
                                    />

                                    <DatePicker
                                      selected={expiryTo}
                                      onChange={(date) => setExpiryTo(date)}
                                      selectsEnd
                                      startDate={expiryFrom}
                                      endDate={expiryTo}
                                      minDate={expiryFrom}
                                      placeholderText="To Date"
                                      dateFormat="dd/MM/yyyy"
                                      className="date-input"
                                    />

                                  </div>
                                )}
                              </div>

                            </div>
                          </th>
                          <th><div className="th-content"><span>Action</span></div></th>
                        </>
                      )}
                    </tr>
                  </thead>

                  <tbody>
                    {paginated.map((item, i) => (
                      <DealRow
                        key={i}
                        item={item}
                        type={type}
                        onDelete={handleDelete}
                      />
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="si-pagination">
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

              <div className="page-counter">
                {endIndex}/{totalItems}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DealsTable;
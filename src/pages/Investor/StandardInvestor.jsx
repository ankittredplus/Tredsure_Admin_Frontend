// StandardInvestor.jsx
import "./StandardInvestor.css";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CalendarIcon from "../../assets/images/dash_calander.png";
import SearchIcon from "../../assets/images/search.png";
import SortIcon from "../../assets/images/sort.png";
import SwapIcon from "../../assets/images/swap.png";

const StandardInvestor = () => {
  const navigate = useNavigate();
  
  const [fromDate, setFromDate] = useState(new Date(2025, 10, 1));
  const [toDate, setToDate] = useState(new Date(2025, 10, 30));
  const [sortOrder, setSortOrder] = useState("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(250);
  
  const toggleSort = () => {
    setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
  };
  
  const [nameFilter, setNameFilter] = useState("");
  const [panFilter, setPanFilter] = useState("");
  const [userTypeFilter, setUserTypeFilter] = useState("");
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  
  const [investmentDropdownOpen, setInvestmentDropdownOpen] = useState(false);
  const [selectedInvestmentRange, setSelectedInvestmentRange] = useState("");
  const [referralDropdownOpen, setReferralDropdownOpen] = useState(false);
  const [selectedReferralRange, setSelectedReferralRange] = useState("");

  /* ------------------- DATA ------------------- */
  
  const investors = [
    { srNo: "01", name: "Solanki Nimesh Rajindrabhai", joiningDate: "03/11/2025", dealsInvested: 200, totalInvestment: "₹10,12,052.56", panCard: "LMGPS9618P", typeOfUser: "Individual", referralEarnings: "5,00,00,000" },
    { srNo: "02", name: "Solanki Nimesh Rajindrabhai", joiningDate: "03/11/2025", dealsInvested: 200, totalInvestment: "₹10,12,052.56", panCard: "LMGPS9618P", typeOfUser: "NRI",        referralEarnings: "5,00,00,000" },
    { srNo: "03", name: "Solanki Nimesh Rajindrabhai", joiningDate: "03/11/2025", dealsInvested: 200, totalInvestment: "₹10,12,052.00", panCard: "LMGPS9618P", typeOfUser: "Company",    referralEarnings: "5,00,00,000" },
    { srNo: "04", name: "Ankit Nimesh Rajindrabhai",    joiningDate: "03/11/2025", dealsInvested: 200, totalInvestment: "₹10,12,052.56", panCard: "LMGPS9618M", typeOfUser: "NRI",        referralEarnings: "5,00,00,000" },
    { srNo: "05", name: "Solanki Nimesh Rajindrabhai", joiningDate: "03/11/2025", dealsInvested: 200, totalInvestment: "₹10,12,052.56", panCard: "LMGPS9618P", typeOfUser: "Company",    referralEarnings: "5,00,00,000" },
    { srNo: "06", name: "Solanki Nimesh Rajindrabhai", joiningDate: "03/11/2025", dealsInvested: 200, totalInvestment: "₹10,12,052.56", panCard: "LMGPS9618P", typeOfUser: "Individual", referralEarnings: "5,00,00,000" },
    { srNo: "07", name: "Solanki Nimesh Rajindrabhai", joiningDate: "03/11/2025", dealsInvested: 200, totalInvestment: "₹10,12,052.56", panCard: "LMGPS9618P", typeOfUser: "Individual", referralEarnings: "5,00,00,000" },
    { srNo: "08", name: "Solanki Nimesh Rajindrabhai", joiningDate: "03/11/2025", dealsInvested: 200, totalInvestment: "₹10,12,052.56", panCard: "LMGPS9618P", typeOfUser: "Company",    referralEarnings: "5,00,00,000" },
    { srNo: "09", name: "Solanki Nimesh Rajindrabhai", joiningDate: "03/11/2025", dealsInvested: 200, totalInvestment: "₹10,12,052.56", panCard: "LMGPS9618P", typeOfUser: "NRI",        referralEarnings: "5,00,00,000" },
    { srNo: "10", name: "Solanki Nimesh Rajindrabhai", joiningDate: "03/11/2025", dealsInvested: 200, totalInvestment: "₹10,12,052.56", panCard: "LMGPS9618P", typeOfUser: "Individual", referralEarnings: "5,00,00,000" },
    { srNo: "11", name: "Solanki Nimesh Rajindrabhai", joiningDate: "03/11/2025", dealsInvested: 200, totalInvestment: "₹10,12,052.56", panCard: "LMGPS9618P", typeOfUser: "NRI",        referralEarnings: "5,00,00,000" },
  ];

/* ------------------- HELPER FUNCTIONS ------------------- */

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

  const value = parseFloat(amount.replace(/,/g, ""));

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

/* ------------------- FILTERING ------------------- */

const filteredInvestors = investors.filter((inv) =>
    inv.name.toLowerCase().includes(nameFilter.toLowerCase()) &&
    matchInvestmentRange(inv.totalInvestment) &&
    inv.panCard.toLowerCase().includes(panFilter.toLowerCase()) &&
    (!userTypeFilter || inv.typeOfUser === userTypeFilter) &&
    matchReferralRange(inv.referralEarnings)
  );
  const referralRanges = [
   "₹0 - ₹1,000",
   "₹1,001 - ₹5,000",
   "₹5,001 - ₹10,000",
   "₹10,001 - ₹25,000",
   "₹25,001 - ₹50,000",
   "₹50,001 & Above"
  ];

/* ------------------- SORTING ------------------- */

  const sortedInvestors = [...filteredInvestors].sort((a, b) => {
    const d1 = new Date(a.joiningDate.split("/").reverse().join("-"));
    const d2 = new Date(b.joiningDate.split("/").reverse().join("-"));
    return sortOrder === "asc" ? d1 - d2 : d2 - d1;
  });

  /* ------------------- PAGINATION ------------------- */

  const totalItems = sortedInvestors.length;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const paginatedInvestors = sortedInvestors.slice(startIndex, endIndex);

  /* ------------------- RANGES ------------------- */

  const investmentRanges = [
    "₹0 - ₹1 Lakh",
    "₹1 Lakh - ₹5 Lakh",
    "₹5 Lakh - ₹25 Lakh",
    "₹25 Lakh - ₹1 Crore",
    "₹1 Crore - ₹10 Crore",
    "₹10 Crore & Above"
  ];


  return (
    <div className="standard-investor-page">
      {/* HEADER */}
      <div className="si-header">
        <div className="si-left">
          <div className="si-invested-card">
            <span>Live Invested Amt.</span>
            <h3>₹89,50,000</h3>
          </div>
        </div>

        {/* DATE FILTERS */}
        <div className="si-date-filters">
          <div className="date-box">
            <span>From</span>
            <div className="date-input-wrapper">
              <img src={CalendarIcon} className="date-icon" alt="Calendar" />
              <DatePicker
                selected={fromDate}
                onChange={(date) => setFromDate(date)}
                dateFormat="dd/MM/yyyy"
                className="date-input"
              />
            </div>
          </div>

          <div className="swap">
            <img src={SwapIcon} className="swap-icon" alt="Swap" />
          </div>

          <div className="date-box">
            <span>To</span>
            <div className="date-input-wrapper">
              <img src={CalendarIcon} className="date-icon" alt="Calendar" />
              <DatePicker
                selected={toDate}
                onChange={(date) => setToDate(date)}
                dateFormat="dd/MM/yyyy"
                className="date-input"
              />
            </div>
          </div>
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
                  <div className="th-spacer"></div>
                </div>
              </th>
              <th>
                <div className="th-content">
                  <span>Investors Name</span>
                  <div className="filter-input-wrapper">
                    <img src={SearchIcon} className="filter-icon" alt="Search" />
                    <input
                      className="table-filter"
                      placeholder="Investor name"
                      value={nameFilter}
                      onChange={(e) => setNameFilter(e.target.value)}
                    />
                  </div>
                </div>
              </th>
              <th className="sortable" onClick={toggleSort}>
                <div className="th-content">
                  <span className="th-label">
                    Joining date
                    <img src={SortIcon} alt="sort" className={`sort-img ${sortOrder}`} />
                  </span>
                  <div className="th-spacer"></div>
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
                  <span className="column-title">Total Investment</span>
                
                  <div className="investment-dropdown">
                    <div
                      className="dropdown-selected"
                      onClick={() =>
                        setInvestmentDropdownOpen((prev) => !prev)
                      }
                    >
                      {selectedInvestmentRange || "Select Range"}
                      <span className={`arrow ${investmentDropdownOpen ? "rotate" : ""}`}>
                        ▼
                      </span>
                    </div>
                    
                    {investmentDropdownOpen && (
                      <div className="investment-popup">
                        {investmentRanges.map((range) => (
                          <div
                            key={range}
                            className={`investment-item ${
                              selectedInvestmentRange === range ? "active" : ""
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
    <span className="column-title">Type of User</span>

    <div className="investment-dropdown">
      <div
        className="dropdown-selected"
        onClick={() => setUserDropdownOpen((prev) => !prev)}
      >
      {userTypeFilter || "Select"}
        <span className={`arrow ${userDropdownOpen ? "rotate" : ""}`}>
          ▼
        </span>
      </div>

      {userDropdownOpen && (
        <div className="investment-popup">
          {["Individual", "Company", "NRI"].map((type) => (
            <div
              key={type}
              className={`investment-item ${
                userTypeFilter === type ? "active" : ""
              }`}
              onClick={() => {
                setUserTypeFilter(type);
                setUserDropdownOpen(false);
              }}
            >
              {type}
            </div>
          ))}
        </div>
      )}
    </div>
  </div>
</th>
<th>
  <div className="th-content">
    <span className="column-title">Referral Earnings</span>

    <div className="investment-dropdown">
      <div
        className="dropdown-selected"
        onClick={() =>
          setReferralDropdownOpen((prev) => !prev)
        }
      >
        {selectedReferralRange || "Select Range"}
        <span className={`arrow ${referralDropdownOpen ? "rotate" : ""}`}>
          ▼
        </span>
      </div>

      {referralDropdownOpen && (
        <div className="investment-popup">
          {referralRanges.map((range) => (
            <div
              key={range}
              className={`investment-item ${
                selectedReferralRange === range ? "active" : ""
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
                <td
                  className="investor-link"
                  onClick={() => navigate(`/investor/details/${item.typeOfUser.toLowerCase()}`)}
                >
                  {item.name}
                </td>
                <td>{item.joiningDate}</td>
                <td>{item.dealsInvested}</td>
                <td>{item.totalInvestment}</td>
                <td>{item.panCard}</td>
                <td>{item.typeOfUser}</td>
                <td>{item.referralEarnings}</td>
                <td>👁</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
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

export default StandardInvestor;

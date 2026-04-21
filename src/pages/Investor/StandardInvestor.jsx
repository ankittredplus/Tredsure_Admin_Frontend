// StandardInvestor.jsx
import "./StandardInvestor.css";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SearchIcon from "../../assets/images/search.png";
import SortIcon from "../../assets/images/sort.png";
import EditIcon from "../../assets/images/edit.png";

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
  const investors = [
    { srNo: "01", name: "Amit Sharma", joiningDate: "12/01/2025", dealsInvested: 120, totalInvestment: "₹5,45,000.00", panCard: "ABTPS1234A", typeOfUser: "Individual", referralEarnings: "1,20,000" },
    { srNo: "02", name: "Neha Patel", joiningDate: "25/02/2025", dealsInvested: 85, totalInvestment: "₹3,20,500.50", panCard: "BNKPP5678B", typeOfUser: "NRI", referralEarnings: "90,000" },
    { srNo: "03", name: "Rajesh Verma", joiningDate: "10/03/2025", dealsInvested: 200, totalInvestment: "₹10,00,000.00", panCard: "CRTPV9012C", typeOfUser: "Company", referralEarnings: "5,00,000" },
    { srNo: "04", name: "Priya Mehta", joiningDate: "18/04/2025", dealsInvested: 60, totalInvestment: "₹2,75,300.75", panCard: "DMTPM3456D", typeOfUser: "Individual", referralEarnings: "75,000" },
    { srNo: "05", name: "Karan Singh", joiningDate: "05/05/2025", dealsInvested: 140, totalInvestment: "₹6,80,250.25", panCard: "ESTPS7890E", typeOfUser: "NRI", referralEarnings: "2,10,000" },
    { srNo: "06", name: "Sneha Iyer", joiningDate: "22/06/2025", dealsInvested: 95, totalInvestment: "₹4,10,100.00", panCard: "FRTPI1122F", typeOfUser: "Company", referralEarnings: "1,50,000" },
    { srNo: "07", name: "Vikram Desai", joiningDate: "30/07/2025", dealsInvested: 180, totalInvestment: "₹8,90,000.00", panCard: "GHTPD3344G", typeOfUser: "Individual", referralEarnings: "3,25,000" },
    { srNo: "08", name: "Anjali Kapoor", joiningDate: "14/08/2025", dealsInvested: 70, totalInvestment: "₹3,60,450.90", panCard: "HJKPK5566H", typeOfUser: "Company", referralEarnings: "1,10,000" },
    { srNo: "09", name: "Rohit Gupta", joiningDate: "01/09/2025", dealsInvested: 110, totalInvestment: "₹5,75,800.80", panCard: "IKLPG7788I", typeOfUser: "NRI", referralEarnings: "2,00,000" },
    { srNo: "10", name: "Pooja Nair", joiningDate: "19/09/2025", dealsInvested: 50, totalInvestment: "₹2,20,000.00", panCard: "JMNPN9900J", typeOfUser: "Individual", referralEarnings: "60,000" },
    { srNo: "11", name: "Arjun Reddy", joiningDate: "07/10/2025", dealsInvested: 160, totalInvestment: "₹7,40,600.60", panCard: "KOPPR2233K", typeOfUser: "Company", referralEarnings: "2,80,000" },
    { srNo: "12", name: "Meera Joshi", joiningDate: "21/10/2025", dealsInvested: 130, totalInvestment: "₹6,25,700.70", panCard: "LQRPM4455L", typeOfUser: "Individual", referralEarnings: "2,30,000" },
    { srNo: "13", name: "Suresh Yadav", joiningDate: "02/11/2025", dealsInvested: 90, totalInvestment: "₹4,50,900.90", panCard: "MSTPY6677M", typeOfUser: "NRI", referralEarnings: "1,75,000" },
    { srNo: "14", name: "Kavita Shah", joiningDate: "15/11/2025", dealsInvested: 75, totalInvestment: "₹3,10,300.30", panCard: "NTUPK8899N", typeOfUser: "Company", referralEarnings: "1,20,000" },
    { srNo: "15", name: "Deepak Choudhary", joiningDate: "28/11/2025", dealsInvested: 145, totalInvestment: "₹6,95,450.45", panCard: "OPVPC0011O", typeOfUser: "Individual", referralEarnings: "2,50,000" },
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
  const sortedInvestors = [...filteredInvestors].sort((a, b) => {
    const d1 = new Date(a.joiningDate.split("/").reverse().join("-"));
    const d2 = new Date(b.joiningDate.split("/").reverse().join("-"));
    return sortOrder === "asc" ? d1 - d2 : d2 - d1;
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

  return (
    <div className="standard-investor-page">

      {/* HEADER OF THE PAGE */}
      <div className="si-header">

        <div className="si-left">
          <div className="si-invested-card">
            <span>Live Invested Amt.</span>
            <h3>₹89,50,000</h3>
          </div>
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

      </div>

      {/* TABLE */}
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
                    <span className="column-title">Type of User</span>

                    <div className="investment-dropdown">
                      <div
                        className="dropdown-selected"
                        onClick={() => setUserDropdownOpen((prev) => !prev)}
                      >
                        {userTypeFilter || "Select"}
                        <span className={`arrow ${userDropdownOpen ? "rotate" : ""}`}>
                          ⌄
                        </span>
                      </div>

                      {userDropdownOpen && (
                        <div className="investment-popup">
                          {["Individual", "Company", "NRI"].map((type) => (
                            <div
                              key={type}
                              className={`investment-item ${userTypeFilter === type ? "active" : ""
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
                  <td data-label="Sr No">{item.srNo}</td>
                  <td
                    data-label="Investor Name"
                    className="investor-link"
                    onClick={() => navigate(`/investor/details/${item.typeOfUser.toLowerCase()}`)}
                  >
                    {item.name}
                  </td>
                  <td data-label="Joining Date">{item.joiningDate}</td>
                  <td data-label="Deals">{item.dealsInvested}</td>
                  <td data-label="Total Investment">{item.totalInvestment}</td>
                  <td data-label="PAN">{item.panCard}</td>
                  <td data-label="User Type">{item.typeOfUser}</td>
                  <td data-label="Referral">{item.referralEarnings}</td>
                  <td data-label="Action" className="action-cell">
                    <img
                      src={EditIcon}
                      alt="edit"
                      className="action-icon"
                      onClick={() =>
                        navigate(`/investor/details/${item.typeOfUser.toLowerCase()}`, {
                          state: { mode: "edit", investor: item }
                        })
                      }
                    />
                    <span
                      className="view-icon"
                      onClick={() =>
                        navigate(`/investor/details/${item.typeOfUser.toLowerCase()}`, {
                          state: { mode: "view", investor: item }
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

      {/* PAGINATION */}
      <div className="si-pagination">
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

import "../Investor/StandardInvestor/StandardInvestor.css";
import "./NetEarnings.css";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useState } from "react";
import SearchIcon from "../../assets/images/search.png";
import SortIcon from "../../assets/images/sort.png";

const NetEarnings = () => {
  const [fromDate, setFromDate] = useState(new Date(2025, 10, 1));
  const [toDate, setToDate] = useState(new Date(2025, 10, 30));
  const [sortOrder, setSortOrder] = useState("asc");

  const [nameFilter, setNameFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [typeDropdownOpen, setTypeDropdownOpen] = useState(false);

  const [investmentDropdownOpen, setInvestmentDropdownOpen] = useState(false);
  const [earningsDropdownOpen, setEarningsDropdownOpen] = useState(false);

  const [selectedInvestmentRange, setSelectedInvestmentRange] = useState("");
  const [selectedEarningsRange, setSelectedEarningsRange] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(250);

  const toggleSort = () => {
    setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
  };
  const data = [
    { srNo: "01", date: "03/11/2025", name: "Solanki Nimesh Rajendrabhai", type: "Individual", deals: 10, invested: "₹12,20,000.00", earnings: "₹12,20,000.00" },
    { srNo: "02", date: "04/11/2025", name: "Shanghai Electric India Pvt Ltd", type: "Company", deals: 12, invested: "₹18,00,000.00", earnings: "₹20,50,000.00" },
    { srNo: "03", date: "05/11/2025", name: "Amit Jain", type: "Individual", deals: 6, invested: "₹6,00,000.00", earnings: "₹7,50,000.00" },
    { srNo: "04", date: "06/11/2025", name: "Reliance Ventures", type: "Company", deals: 25, invested: "₹50,00,000.00", earnings: "₹65,00,000.00" },
    { srNo: "05", date: "07/11/2025", name: "Neha Patel", type: "Individual", deals: 8, invested: "₹8,20,000.00", earnings: "₹9,10,000.00" },
    { srNo: "06", date: "08/11/2025", name: "Tata Capital", type: "Company", deals: 30, invested: "₹80,00,000.00", earnings: "₹1,05,00,000.00" },
    { srNo: "07", date: "09/11/2025", name: "Rohit Sharma", type: "Individual", deals: 7, invested: "₹7,00,000.00", earnings: "₹8,40,000.00" },
    { srNo: "08", date: "10/11/2025", name: "Infosys Ltd", type: "Company", deals: 20, invested: "₹40,00,000.00", earnings: "₹52,00,000.00" },
    { srNo: "09", date: "11/11/2025", name: "Pooja Mehta", type: "Individual", deals: 11, invested: "₹14,00,000.00", earnings: "₹17,00,000.00" },
    { srNo: "10", date: "12/11/2025", name: "Wipro Enterprises", type: "Company", deals: 18, invested: "₹32,00,000.00", earnings: "₹39,00,000.00" },
    { srNo: "11", date: "13/11/2025", name: "Karan Singh", type: "Individual", deals: 5, invested: "₹5,50,000.00", earnings: "₹6,80,000.00" },
    { srNo: "12", date: "14/11/2025", name: "Adani Group", type: "Company", deals: 22, invested: "₹60,00,000.00", earnings: "₹74,00,000.00" },
    { srNo: "13", date: "15/11/2025", name: "Sneha Kapoor", type: "Individual", deals: 9, invested: "₹9,50,000.00", earnings: "₹11,20,000.00" },
    { srNo: "14", date: "16/11/2025", name: "HDFC Securities", type: "Company", deals: 28, invested: "₹70,00,000.00", earnings: "₹92,00,000.00" },
    { srNo: "15", date: "17/11/2025", name: "Vikas Jain", type: "Individual", deals: 4, invested: "₹4,00,000.00", earnings: "₹5,10,000.00" },
  ];
  const getNumericValue = (value) => parseFloat(value.replace(/[₹,]/g, ""));

const matchRange = (amount, range) => {
  if (!range) return true;

  const value = getNumericValue(amount);

  switch (range) {
    case "₹0 - ₹1 Lakh":
      return value >= 0 && value <= 100000;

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

  const filteredData = data.filter((d) =>
    d.name.toLowerCase().includes(nameFilter.toLowerCase()) &&
    (!typeFilter || d.type === typeFilter) &&
    matchRange(d.invested, selectedInvestmentRange) &&
    matchRange(d.earnings, selectedEarningsRange)
  );

  const sortedData = [...filteredData].sort((a, b) => {
    const d1 = new Date(a.date.split("/").reverse().join("-"));
    const d2 = new Date(b.date.split("/").reverse().join("-"));
    return sortOrder === "asc" ? d1 - d2 : d2 - d1;
  });

  const totalItems = sortedData.length;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const paginatedData = sortedData.slice(startIndex, endIndex);

  const investmentRanges = [
    "₹5 Lakh - ₹25 Lakh",
    "₹25 Lakh - ₹1 Crore"
  ];

  return (
    <div className="standard-investor-page net-earnings-page">

      {/* TABLE */}
      <div className="si-table-card">
        <table>
          <thead>
            <tr className="th-row">

              <th><span>Sr no.</span></th>

              <th className="sortable" onClick={toggleSort}>
                <span className="th-label">
                  Date
                  <img src={SortIcon} className={`sort-img ${sortOrder}`} />
                </span>
              </th>

              <th>
                <span>Beneficiary Name</span>
                <div className="filter-input-wrapper">
                  <img src={SearchIcon} className="filter-icon" />
                  <input
                    className="table-filter"
                    placeholder="Search"
                    value={nameFilter}
                    onChange={(e) => setNameFilter(e.target.value)}
                  />
                </div>
              </th>

              <th>
                <span>Type Of Beneficiary</span>
              </th>

              <th><span>Number Of Deals</span></th>

              <th>
                <span className="column-title">Invested Amount</span>
                <div className="investment-dropdown">
                  <div
                    className="dropdown-selected"
                    onClick={() => setInvestmentDropdownOpen((p) => !p)}
                  >
                    {selectedInvestmentRange || "Select Range"}
                    <span className={`arrow ${investmentDropdownOpen ? "rotate" : ""}`}>⌄</span>
                  </div>

                  {investmentDropdownOpen && (
                    <div className="investment-popup">
                      {investmentRanges.map((range) => (
                        <div
                          key={range}
                          className={`investment-item ${selectedInvestmentRange === range ? "active" : ""}`}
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
              </th>

              <th>
                <span className="column-title">Earnings</span>
                <div className="investment-dropdown">
                  <div
                    className="dropdown-selected"
                    onClick={() => setEarningsDropdownOpen((p) => !p)}
                  >
                    {selectedEarningsRange || "Select Range"}
                    <span className={`arrow ${earningsDropdownOpen ? "rotate" : ""}`}>⌄</span>
                  </div>

                  {earningsDropdownOpen && (
                    <div className="investment-popup">
                      {investmentRanges.map((range) => (
                        <div
                          key={range}
                          className={`investment-item ${selectedEarningsRange === range ? "active" : ""}`}
                          onClick={() => {
                            setSelectedEarningsRange(range);
                            setEarningsDropdownOpen(false);
                          }}
                        >
                          {range}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </th>

            </tr>
          </thead>

          <tbody>
            {paginatedData.map((item, i) => (
              <tr key={i}>
                <td>{item.srNo}</td>
                <td>{item.date}</td>
                <td>{item.name}</td>
                <td>{item.type}</td>
                <td>{item.deals}</td>
                <td>{item.invested}</td>
                <td>{item.earnings}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="si-pagination">
        <div className="pagination-controls">
          <button className="page-btn">«</button>
          <button className="page-btn" onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}>‹</button>
          <span className="page-number active">{currentPage}</span>
          <button className="page-btn" onClick={() => setCurrentPage((p) => (endIndex < totalItems ? p + 1 : p))}>›</button>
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

export default NetEarnings;
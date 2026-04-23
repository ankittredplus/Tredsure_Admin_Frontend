import React, { useState } from "react";
import "../InvestorDeals/InvestorDeals.css";
import PrevDouble from "@assets/images/prev-double.png";
import PrevIcon from "@assets/images/prev.png";
import NextIcon from "@assets/images/next.png";
import NextDouble from "@assets/images/next-double.png";
import FilterIcon from "@assets/images/filter.png";

const InvestorListing = () => {
  const investors = [
    {
      joinDate: "03/11/2025",
      name: "SWATHI DEVI KANITHAI",
      type: "Individual",
      totalInvestment: "₹21,73,972.60",
      liveInvestment: "₹21,73,972.60",
      totalEarnings: "₹11,21,73,972.60",
    },
    {
      joinDate: "15/09/2024",
      name: "RAHUL SHARMA",
      type: "Individual",
      totalInvestment: "₹5,40,000.00",
      liveInvestment: "₹4,90,000.00",
      totalEarnings: "₹1,25,000.00",
    },
    {
      joinDate: "22/01/2023",
      name: "MEHTA ENTERPRISES",
      type: "Corporate",
      totalInvestment: "₹50,00,000.00",
      liveInvestment: "₹45,00,000.00",
      totalEarnings: "₹12,75,000.00",
    },
    {
      joinDate: "10/07/2025",
      name: "PRIYA PATEL",
      type: "Individual",
      totalInvestment: "₹8,75,500.00",
      liveInvestment: "₹8,00,000.00",
      totalEarnings: "₹2,15,300.00",
    },
    {
      joinDate: "05/12/2022",
      name: "KAPOOR HOLDINGS",
      type: "Corporate",
      totalInvestment: "₹1,20,00,000.00",
      liveInvestment: "₹1,10,00,000.00",
      totalEarnings: "₹35,50,000.00",
    },
    {
      joinDate: "18/03/2024",
      name: "AMIT VERMA",
      type: "Individual",
      totalInvestment: "₹12,00,000.00",
      liveInvestment: "₹11,20,000.00",
      totalEarnings: "₹3,40,000.00",
    },
    {
      joinDate: "29/08/2023",
      name: "GLOBAL TECH PVT LTD",
      type: "Corporate",
      totalInvestment: "₹75,00,000.00",
      liveInvestment: "₹70,00,000.00",
      totalEarnings: "₹18,60,000.00",
    },
    {
      joinDate: "11/02/2025",
      name: "NEHA SINGH",
      type: "Individual",
      totalInvestment: "₹6,25,000.00",
      liveInvestment: "₹6,00,000.00",
      totalEarnings: "₹1,10,000.00",
    },
    {
      joinDate: "07/06/2024",
      name: "ARJUN REDDY",
      type: "Individual",
      totalInvestment: "₹9,80,000.00",
      liveInvestment: "₹9,50,000.00",
      totalEarnings: "₹2,45,000.00",
    },
    {
      joinDate: "19/10/2023",
      name: "SHREE FINCORP",
      type: "Corporate",
      totalInvestment: "₹2,00,00,000.00",
      liveInvestment: "₹1,85,00,000.00",
      totalEarnings: "₹55,00,000.00",
    },
    {
      joinDate: "25/04/2025",
      name: "KAVITA NAIR",
      type: "Individual",
      totalInvestment: "₹4,75,000.00",
      liveInvestment: "₹4,50,000.00",
      totalEarnings: "₹90,000.00",
    },
    {
      joinDate: "13/01/2024",
      name: "ROYAL INVESTMENTS LLP",
      type: "Corporate",
      totalInvestment: "₹95,00,000.00",
      liveInvestment: "₹90,00,000.00",
      totalEarnings: "₹22,30,000.00",
    },
    {
      joinDate: "02/09/2025",
      name: "VIKRAM DESAI",
      type: "Individual",
      totalInvestment: "₹7,60,000.00",
      liveInvestment: "₹7,10,000.00",
      totalEarnings: "₹1,75,000.00",
    },
    {
      joinDate: "16/11/2023",
      name: "ZENITH CAPITAL",
      type: "Corporate",
      totalInvestment: "₹1,50,00,000.00",
      liveInvestment: "₹1,40,00,000.00",
      totalEarnings: "₹40,00,000.00",
    },
    {
      joinDate: "30/05/2024",
      name: "ANJALI GUPTA",
      type: "Individual",
      totalInvestment: "₹3,90,000.00",
      liveInvestment: "₹3,60,000.00",
      totalEarnings: "₹75,000.00",
    },
  ];
  const [sortOrder, setSortOrder] = useState("asc");
  const [filteredInvestor, setFilteredInvestor] = useState(investors);
  const toggleFilter = () => {
    const sorted = [...filteredInvestor].sort((a, b) => {
      const parseDate = (str) => {
        const [day, month, year] = str.split("/");
        return new Date(`${year}-${month}-${day}`); // correct format
      };

      const dateA = parseDate(a.joinDate);
      const dateB = parseDate(b.joinDate);

      return sortOrder === "asc"
        ? dateA - dateB
        : dateB - dateA;
    });

    setFilteredInvestor(sorted);
    setSortOrder(sortOrder === "asc" ? "desc" : "asc");
  };

  return (
    <div className="investor-deals-page">
      {/* TABLE */}
      <div className="deals-table-card">
        <table>
          <thead>
            <tr>
              <th>Sr no.</th>
              <th className="th-with-filter">
                Date of Joining
                <img
                  src={FilterIcon}
                  alt="filter"
                  className="filter-icon"
                  onClick={toggleFilter}
                />
              </th>

              <th>Investors name</th>
              <th>Type of Investor</th>
              <th>Total Investment</th>
              <th>Live Investment</th>
              <th>Total Earnings</th>
            </tr>
          </thead>

          <tbody>
            {filteredInvestor.map((item, i) => (
              <tr key={i}>
                <td>{String(i + 1).padStart(2, "0")}</td>
                <td>{item.joinDate}</td>
                <td>{item.name}</td>
                <td>{item.type}</td>
                <td>{item.totalInvestment}</td>
                <td>{item.liveInvestment}</td>
                <td>{item.totalEarnings}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="deals-pagination">

        {/* LEFT PAGINATION */}
        <div className="pagination-controls">

          <button className="page-btn">
            <img src={PrevDouble} alt="first" />
          </button>

          <button className="page-btn">
            <img src={PrevIcon} alt="prev" />
          </button>

          <span className="page-number active">1</span>
          <span className="page-number ">2</span>
          <span className="page-number">3</span>
          <span className="page-number">…</span>
          <span className="page-number">5</span>

          <button className="page-btn">
            <img src={NextIcon} alt="next" />
          </button>

          <button className="page-btn">
            <img src={NextDouble} alt="last" />
          </button>

        </div>

        {/* ITEMS PER PAGE */}
        <div className="items-per-page">
          <select className="ipp-select">
            <option>50</option>
            <option>25</option>
            <option>10</option>
          </select>
          <span>Items Per Page</span>
        </div>

        {/* RIGHT COUNTER */}
        <div className="page-counter">
          50/248
        </div>

      </div>


    </div>
  );
};

export default InvestorListing;

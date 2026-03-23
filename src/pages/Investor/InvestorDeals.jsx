import React, {useState} from "react";
import "./InvestorDeals.css";
import PrevDouble from "../../assets/images/prev-double.png";
import PrevIcon from "../../assets/images/prev.png";
import NextIcon from "../../assets/images/next.png";
import NextDouble from "../../assets/images/next-double.png";
import FilterIcon from "../../assets/images/filter.png";

const InvestorDeals = () => {
const deals = [
  {
    date: "01/11/2025",
    invoiceBy: "Apex Finance Private Limited",
    invoiceNo: "APX/INV/101/2025",
    repaymentDate: "15/11/2025",
    repaymentAmount: "₹5,45,000.00",
    platformFees: "₹5,000.00",
    tds: "₹500.00",
  },
  {
    date: "02/11/2025",
    invoiceBy: "Zenith Solutions Pvt Ltd",
    invoiceNo: "ZEN/204/2025",
    repaymentDate: "18/11/2025",
    repaymentAmount: "₹8,20,450.75",
    platformFees: "₹8,200.00",
    tds: "₹820.00",
  },
  {
    date: "04/11/2025",
    invoiceBy: "BlueSky Trading Co.",
    invoiceNo: "BST/778/2025",
    repaymentDate: "20/11/2025",
    repaymentAmount: "₹3,75,000.00",
    platformFees: "₹3,750.00",
    tds: "₹375.00",
  },
  {
    date: "05/11/2025",
    invoiceBy: "Orbit Enterprises",
    invoiceNo: "ORB/551/2025",
    repaymentDate: "22/11/2025",
    repaymentAmount: "₹9,10,000.00",
    platformFees: "₹9,100.00",
    tds: "₹910.00",
  },
  {
    date: "06/11/2025",
    invoiceBy: "GreenField Agro Ltd",
    invoiceNo: "GF/332/2025",
    repaymentDate: "25/11/2025",
    repaymentAmount: "₹4,60,000.00",
    platformFees: "₹4,600.00",
    tds: "₹460.00",
  },
  {
    date: "07/11/2025",
    invoiceBy: "NextGen Retail Pvt Ltd",
    invoiceNo: "NGR/119/2025",
    repaymentDate: "27/11/2025",
    repaymentAmount: "₹6,25,300.50",
    platformFees: "₹6,253.00",
    tds: "₹625.00",
  },
  {
    date: "08/11/2025",
    invoiceBy: "Sunrise Textiles",
    invoiceNo: "SRT/890/2025",
    repaymentDate: "29/11/2025",
    repaymentAmount: "₹7,80,000.00",
    platformFees: "₹7,800.00",
    tds: "₹780.00",
  },
  {
    date: "09/11/2025",
    invoiceBy: "Vertex Manufacturing Ltd",
    invoiceNo: "VM/441/2025",
    repaymentDate: "02/12/2025",
    repaymentAmount: "₹11,20,000.00",
    platformFees: "₹11,200.00",
    tds: "₹1,120.00",
  },
  {
    date: "10/11/2025",
    invoiceBy: "Crystal Logistics",
    invoiceNo: "CL/673/2025",
    repaymentDate: "04/12/2025",
    repaymentAmount: "₹2,95,000.00",
    platformFees: "₹2,950.00",
    tds: "₹295.00",
  },
  {
    date: "11/11/2025",
    invoiceBy: "Nova Energy Pvt Ltd",
    invoiceNo: "NE/555/2025",
    repaymentDate: "06/12/2025",
    repaymentAmount: "₹13,40,000.00",
    platformFees: "₹13,400.00",
    tds: "₹1,340.00",
  },
  {
    date: "12/11/2025",
    invoiceBy: "Alpha Electronics",
    invoiceNo: "AE/903/2025",
    repaymentDate: "08/12/2025",
    repaymentAmount: "₹5,90,000.00",
    platformFees: "₹5,900.00",
    tds: "₹590.00",
  },
  {
    date: "13/11/2025",
    invoiceBy: "Metro Developers",
    invoiceNo: "MD/221/2025",
    repaymentDate: "10/12/2025",
    repaymentAmount: "₹14,75,000.00",
    platformFees: "₹14,750.00",
    tds: "₹1,475.00",
  },
  {
    date: "14/11/2025",
    invoiceBy: "Pioneer Steel Ltd",
    invoiceNo: "PS/808/2025",
    repaymentDate: "12/12/2025",
    repaymentAmount: "₹9,95,000.00",
    platformFees: "₹9,950.00",
    tds: "₹995.00",
  },
  {
    date: "15/11/2025",
    invoiceBy: "Galaxy Pharmaceuticals",
    invoiceNo: "GP/310/2025",
    repaymentDate: "15/12/2025",
    repaymentAmount: "₹6,10,500.00",
    platformFees: "₹6,105.00",
    tds: "₹610.00",
  },
  {
    date: "16/11/2025",
    invoiceBy: "Royal Packaging Pvt Ltd",
    invoiceNo: "RP/111/2025",
    repaymentDate: "17/12/2025",
    repaymentAmount: "₹3,25,000.00",
    platformFees: "₹3,250.00",
    tds: "₹325.00",
  },
  {
    date: "17/11/2025",
    invoiceBy: "Urban Foods Ltd",
    invoiceNo: "UF/640/2025",
    repaymentDate: "19/12/2025",
    repaymentAmount: "₹7,30,000.00",
    platformFees: "₹7,300.00",
    tds: "₹730.00",
  },
  {
    date: "18/11/2025",
    invoiceBy: "Infinity Motors",
    invoiceNo: "IM/723/2025",
    repaymentDate: "21/12/2025",
    repaymentAmount: "₹12,60,000.00",
    platformFees: "₹12,600.00",
    tds: "₹1,260.00",
  },
  {
    date: "19/11/2025",
    invoiceBy: "Delta Construction",
    invoiceNo: "DC/512/2025",
    repaymentDate: "23/12/2025",
    repaymentAmount: "₹10,10,000.00",
    platformFees: "₹10,100.00",
    tds: "₹1,010.00",
  },
  {
    date: "20/11/2025",
    invoiceBy: "Skyline Interiors",
    invoiceNo: "SI/289/2025",
    repaymentDate: "25/12/2025",
    repaymentAmount: "₹4,85,000.00",
    platformFees: "₹4,850.00",
    tds: "₹485.00",
  },
  {
    date: "21/11/2025",
    invoiceBy: "Prime Engineering Ltd",
    invoiceNo: "PE/999/2025",
    repaymentDate: "27/12/2025",
    repaymentAmount: "₹15,20,000.00",
    platformFees: "₹15,200.00",
    tds: "₹1,520.00",
  },
];
const [sortOrder, setSortOrder] = useState("asc");
const [filteredDeal, setFilteredDeal] = useState(deals);

const toggleFilter = () => {
  const sorted = [...filteredDeal].sort((a, b) => {
    const parseDate = (str) => {
      const [day, month, year] = str.split("/");
      return new Date(`${year}-${month}-${day}`); // correct format
    };

    const dateA = parseDate(a.date);
    const dateB = parseDate(b.date);

    return sortOrder === "asc"
      ? dateA - dateB
      : dateB - dateA;
  });

  setFilteredDeal(sorted);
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
                Date of Invested
                <img
                  src={FilterIcon}
                  alt="filter"
                  className="filter-icon"
                  onClick={toggleFilter}
                />
              </th>
              <th>Invoice raised by</th>
              <th>Invoice No.</th>
              <th>Repayment Date</th>
              <th>Repayment Amount</th>
              <th>Platform Fees</th>
              <th>TDS Amount</th>
            </tr>
          </thead>

          <tbody>
            {filteredDeal.map((item, i) => (
              <tr key={i}>
                <td>{String(i + 1).padStart(2, "0")}</td>
                <td>{item.date}</td>
                <td>{item.invoiceBy}</td>
                <td>{item.invoiceNo}</td>
                <td>{item.repaymentDate}</td>
                <td>{item.repaymentAmount}</td>
                <td>{item.platformFees}</td>
                <td>{item.tds}</td>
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
    <span className="page-number">2</span>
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

export default InvestorDeals;

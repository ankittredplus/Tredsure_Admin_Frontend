import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import SortIcon from "../../assets/images/sort.png";
import "./VendorDeals.css";

const mockDeals = [
  {
    id: 1,
    date: "01/02/2025",
    invoiceBy: "Dinjan Infotech Private Limited",
    invoiceNo: "REL/VTPL/501/2024",
    dealAmount: "₹25,00,000",
    soldAmount: "₹15,00,000",
    unsoldAmount: "₹10,00,000",
  },
  {
    id: 2,
    date: "05/02/2025",
    invoiceBy: "Tata Consultancy Services",
    invoiceNo: "REL/VTPL/502/2024",
    dealAmount: "₹60,00,000",
    soldAmount: "₹45,00,000",
    unsoldAmount: "₹15,00,000",
  },
  {
    id: 3,
    date: "10/02/2025",
    invoiceBy: "Infosys Limited",
    invoiceNo: "REL/VTPL/503/2024",
    dealAmount: "₹30,00,000",
    soldAmount: "₹10,00,000",
    unsoldAmount: "₹20,00,000",
  },
  {
    id: 4,
    date: "12/02/2025",
    invoiceBy: "Wipro Enterprises",
    invoiceNo: "REL/VTPL/504/2024",
    dealAmount: "₹75,00,000",
    soldAmount: "₹50,00,000",
    unsoldAmount: "₹25,00,000",
  },
  {
    id: 5,
    date: "15/02/2025",
    invoiceBy: "HCL Technologies",
    invoiceNo: "REL/VTPL/505/2024",
    dealAmount: "₹90,00,000",
    soldAmount: "₹60,00,000",
    unsoldAmount: "₹30,00,000",
  },
  {
    id: 6,
    date: "18/02/2025",
    invoiceBy: "Reliance Industries",
    invoiceNo: "REL/VTPL/506/2024",
    dealAmount: "₹1,20,00,000",
    soldAmount: "₹80,00,000",
    unsoldAmount: "₹40,00,000",
  },
  {
    id: 7,
    date: "20/02/2025",
    invoiceBy: "Adani Enterprises",
    invoiceNo: "REL/VTPL/507/2024",
    dealAmount: "₹55,00,000",
    soldAmount: "₹25,00,000",
    unsoldAmount: "₹30,00,000",
  },
  {
    id: 8,
    date: "22/02/2025",
    invoiceBy: "Mahindra & Mahindra",
    invoiceNo: "REL/VTPL/508/2024",
    dealAmount: "₹42,00,000",
    soldAmount: "₹20,00,000",
    unsoldAmount: "₹22,00,000",
  },
  {
    id: 9,
    date: "25/02/2025",
    invoiceBy: "Larsen & Toubro",
    invoiceNo: "REL/VTPL/509/2024",
    dealAmount: "₹85,00,000",
    soldAmount: "₹70,00,000",
    unsoldAmount: "₹15,00,000",
  },
  {
    id: 10,
    date: "27/02/2025",
    invoiceBy: "Tech Mahindra",
    invoiceNo: "REL/VTPL/510/2024",
    dealAmount: "₹38,00,000",
    soldAmount: "₹18,00,000",
    unsoldAmount: "₹20,00,000",
  },
  {
    id: 11,
    date: "01/03/2025",
    invoiceBy: "Bajaj Finserv",
    invoiceNo: "REL/VTPL/511/2024",
    dealAmount: "₹65,00,000",
    soldAmount: "₹40,00,000",
    unsoldAmount: "₹25,00,000",
  },
  {
    id: 12,
    date: "03/03/2025",
    invoiceBy: "ICICI Bank",
    invoiceNo: "REL/VTPL/512/2024",
    dealAmount: "₹1,10,00,000",
    soldAmount: "₹90,00,000",
    unsoldAmount: "₹20,00,000",
  },
  {
    id: 13,
    date: "03/06/2025",
    invoiceBy: "ICICI Bank",
    invoiceNo: "REL/VTPL/568/2024",
    dealAmount: "₹1,56,00,000",
    soldAmount: "₹90,56,000",
    unsoldAmount: "₹20,89,000",
  },
  {
    id: 14,
    date: "03/03/2026",
    invoiceBy: "ICICI Bank",
    invoiceNo: "REL/VTPL/512/2024",
    dealAmount: "₹1,69,00,000",
    soldAmount: "₹90,69,000",
    unsoldAmount: "69,00,000",
  },
  {
    id: 15,
    date: "25/03/2026",
    invoiceBy: "ICICI Bank",
    invoiceNo: "REL/VTPL/896/2024",
    dealAmount: "₹69,10,00,000",
    soldAmount: "96,00,000",
    unsoldAmount: "₹20,56,000",
  },
];

const VendorDeals = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(15);
  const [sortOrder, setSortOrder] = useState("asc");
  const parseDate = (dateStr) => {
    const [day, month, year] = dateStr.split("/");
    return new Date(`${year}-${month}-${day}`);
  };
  const sortedDeals = [...mockDeals].sort((a, b) => {
    const dateA = parseDate(a.date);
    const dateB = parseDate(b.date);

    return sortOrder === "asc"
      ? dateA - dateB
      : dateB - dateA;
  });
  const totalItems = sortedDeals.length;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const paginatedDeals = sortedDeals.slice(startIndex, endIndex);
  const toggleSort = () => {
    setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
  };
  return (
    <div className="vendor-deals-page">
      <div className="vendor-deals-container">

        <div className="vendor-deals-card">

          {/* TABLE */}
          <div className="table-scroll">
            <div className="vendor-deals-table">
              <div className="table-inner">

                <div className="deals-table-header">
                  <span>Sr no.</span>
                  <span className="sortable-header" onClick={toggleSort}>
                    Date of Deal
                    <img
                      src={SortIcon}
                      alt="sort"
                      className={`sort-icon ${sortOrder}`}
                    />
                  </span>
                  <span>Invoice raised by</span>
                  <span>Invoice No.</span>
                  <span className="text-right">Deal Amount</span>
                  <span className="text-right">Sold Amount</span>
                  <span className="text-right">Unsold Amount</span>
                </div>

                {paginatedDeals.map((deal) => (
                  <div key={deal.id} className="deals-table-row">
                    <span>{String(deal.id).padStart(2, "0")}</span>
                    <span>{deal.date}</span>
                    <span>{deal.invoiceBy}</span>
                    <span>{deal.invoiceNo}</span>
                    <span className="text-right">{deal.dealAmount}</span>
                    <span className="text-right">{deal.soldAmount}</span>
                    <span className="text-right">{deal.unsoldAmount}</span>
                  </div>
                ))}

              </div>
            </div>
          </div>

          {/* PAGINATION MOVED INSIDE CARD */}
          <div className="si-pagination">
            <div className="si-pagination-left">
              <div className="pagination-controls">
                <button className="page-btn">«</button>
                <button className="page-btn" onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}>‹</button>
                <span className="page-number active">{currentPage}</span>
                <button className="page-btn" onClick={() => setCurrentPage((p) => endIndex < totalItems ? p + 1 : p)}>›</button>
                <button className="page-btn">»</button>
              </div>

              <div className="items-per-page">
                <select value={itemsPerPage} onChange={(e) => { setItemsPerPage(Number(e.target.value)); setCurrentPage(1); }}>
                  <option value={50}>50</option>
                  <option value={30}>30</option>
                  <option value={20}>20</option>
                  <option value={10}>10</option>
                </select>
                <span>Items Per Page</span>
              </div>
            </div>

            <div className="page-counter">
              {endIndex}/{totalItems}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default VendorDeals;
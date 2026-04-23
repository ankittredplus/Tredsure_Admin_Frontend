import React, { useState } from "react";
import VendorTableHeader from "./VendorTableHeader";
import VendorTableRow from "./VendorTableRow";
import "./vendor.css";

const mockData = [
  {
    vendorName: "Adani Transmission Ltd",
    vendorCode: "VNRK1001",
    authorizedPerson: "Ravi Patel",
    contact: "+91 9825012345",
    liveDeal: "03",
    totalDeal: "45",
  },
  {
    vendorName: "Reliance Energy Solutions",
    vendorCode: "VNRK1002",
    authorizedPerson: "Neha Shah",
    contact: "+91 9898989898",
    liveDeal: "05",
    totalDeal: "60",
  },
  {
    vendorName: "Tata Infrastructure Pvt Ltd",
    vendorCode: "VNRK1003",
    authorizedPerson: "Amit Desai",
    contact: "+91 9876543210",
    liveDeal: "02",
    totalDeal: "38",
  },
  {
    vendorName: "L&T Construction Division",
    vendorCode: "VNRK1004",
    authorizedPerson: "Sanjay Mehta",
    contact: "+91 9811122233",
    liveDeal: "06",
    totalDeal: "80",
  },
  {
    vendorName: "Mahindra Electric Mobility",
    vendorCode: "VNRK1005",
    authorizedPerson: "Kiran Nair",
    contact: "+91 9765432109",
    liveDeal: "01",
    totalDeal: "25",
  },
  {
    vendorName: "Siemens India Projects",
    vendorCode: "VNRK1006",
    authorizedPerson: "Rahul Kapoor",
    contact: "+91 9123456789",
    liveDeal: "04",
    totalDeal: "50",
  },
  {
    vendorName: "ABB Power Systems",
    vendorCode: "VNRK1007",
    authorizedPerson: "Priya Verma",
    contact: "+91 9988776655",
    liveDeal: "03",
    totalDeal: "42",
  },
  {
    vendorName: "NTPC Renewable Energy",
    vendorCode: "VNRK1008",
    authorizedPerson: "Ankit Sharma",
    contact: "+91 9001122334",
    liveDeal: "07",
    totalDeal: "95",
  },
  {
    vendorName: "JSW Energy Solutions",
    vendorCode: "VNRK1009",
    authorizedPerson: "Vikas Jain",
    contact: "+91 9345678901",
    liveDeal: "02",
    totalDeal: "33",
  },
  {
    vendorName: "Suzlon Wind Tech",
    vendorCode: "VNRK1010",
    authorizedPerson: "Deepak Singh",
    contact: "+91 9212345678",
    liveDeal: "05",
    totalDeal: "70",
  },
  {
    vendorName: "Sterling & Wilson Solar",
    vendorCode: "VNRK1011",
    authorizedPerson: "Nikhil Patel",
    contact: "+91 9456781230",
    liveDeal: "01",
    totalDeal: "20",
  },
  {
    vendorName: "Azure Power India",
    vendorCode: "VNRK1012",
    authorizedPerson: "Arjun Reddy",
    contact: "+91 9871234567",
    liveDeal: "04",
    totalDeal: "55",
  },
  {
    vendorName: "ReNew Energy Global",
    vendorCode: "VNRK1013",
    authorizedPerson: "Varun Khanna",
    contact: "+91 9090909090",
    liveDeal: "06",
    totalDeal: "88",
  },
  {
    vendorName: "BHEL Power Projects",
    vendorCode: "VNRK1014",
    authorizedPerson: "Suresh Kumar",
    contact: "+91 9785612345",
    liveDeal: "03",
    totalDeal: "47",
  },
  {
    vendorName: "Hindustan Power Ltd",
    vendorCode: "VNRK1015",
    authorizedPerson: "Manish Gupta",
    contact: "+91 9654321876",
    liveDeal: "02",
    totalDeal: "36",
  },
  {
    vendorName: "ReNew Energy Global",
    vendorCode: "VNRK1013",
    authorizedPerson: "Varun Khanna",
    contact: "+91 9090909090",
    liveDeal: "06",
    totalDeal: "88",
  },
  {
    vendorName: "BHEL Power Projects",
    vendorCode: "VNRK1014",
    authorizedPerson: "Suresh Kumar",
    contact: "+91 9785612345",
    liveDeal: "03",
    totalDeal: "47",
  },
  {
    vendorName: "Hindustan Power Ltd",
    vendorCode: "VNRK1015",
    authorizedPerson: "Manish Gupta",
    contact: "+91 9654321876",
    liveDeal: "02",
    totalDeal: "36",
  },
  {
    vendorName: "ReNew Energy Global",
    vendorCode: "VNRK1013",
    authorizedPerson: "Varun Khanna",
    contact: "+91 9090909090",
    liveDeal: "06",
    totalDeal: "88",
  },
  {
    vendorName: "BHEL Power Projects",
    vendorCode: "VNRK1014",
    authorizedPerson: "Suresh Kumar",
    contact: "+91 9785612345",
    liveDeal: "03",
    totalDeal: "47",
  },
  {
    vendorName: "Hindustan Power Ltd",
    vendorCode: "VNRK1015",
    authorizedPerson: "Manish Gupta",
    contact: "+91 9654321876",
    liveDeal: "02",
    totalDeal: "36",
  },
  {
    vendorName: "ReNew Energy Global",
    vendorCode: "VNRK1013",
    authorizedPerson: "Varun Khanna",
    contact: "+91 9090909090",
    liveDeal: "06",
    totalDeal: "88",
  },
  {
    vendorName: "BHEL Power Projects",
    vendorCode: "VNRK1014",
    authorizedPerson: "Suresh Kumar",
    contact: "+91 9785612345",
    liveDeal: "03",
    totalDeal: "47",
  },
  {
    vendorName: "Hindustan Power Ltd",
    vendorCode: "VNRK1015",
    authorizedPerson: "Manish Gupta",
    contact: "+91 9654321876",
    liveDeal: "02",
    totalDeal: "36",
  },
  {
    vendorName: "ReNew Energy Global",
    vendorCode: "VNRK1013",
    authorizedPerson: "Varun Khanna",
    contact: "+91 9090909090",
    liveDeal: "06",
    totalDeal: "88",
  },
  {
    vendorName: "BHEL Power Projects",
    vendorCode: "VNRK1014",
    authorizedPerson: "Suresh Kumar",
    contact: "+91 9785612345",
    liveDeal: "03",
    totalDeal: "47",
  },
  {
    vendorName: "Hindustan Power Ltd",
    vendorCode: "VNRK1015",
    authorizedPerson: "Manish Gupta",
    contact: "+91 9654321876",
    liveDeal: "02",
    totalDeal: "36",
  }
];

const VendorTable = () => {
  const [vendors, setVendors] = useState(mockData);
  const [sortOrder, setSortOrder] = useState("asc");

  const toggleSort = () => {
    setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
  };
  const [filters, setFilters] = useState({
    vendorName: "",
    vendorCode: "",
    authorizedPerson: "",
    contact: "",
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(15);

  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value });
  };

  const filteredData = vendors.filter((item) =>
    Object.keys(filters).every((key) =>
      item[key].toLowerCase().includes(filters[key].toLowerCase())
    )
  );

  // ✅ pagination logic (added)
  const totalItems = filteredData.length;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const sortedData = [...filteredData].sort((a, b) => {
    const nameA = a.vendorName.toLowerCase();
    const nameB = b.vendorName.toLowerCase();

    if (sortOrder === "asc") {
      return nameA.localeCompare(nameB);
    } else {
      return nameB.localeCompare(nameA);
    }
  });
  const paginatedData = sortedData.slice(startIndex, endIndex);

  const handleDeleteVendor = (code) => {
    setVendors((prev) => prev.filter((v) => v.vendorCode !== code));
  };

  return (
    <div className="standard-investor-page">
      <div className="page-wrapper">

        {/* TABLE SCROLL WRAPPER — only this scrolls */}
        <div className="si-table-scroll-outer">
          <div className="si-table-card">
            <div className="si-table-inner">
              <table>
                <thead>
                  <VendorTableHeader
                    filters={filters}
                    onFilterChange={handleFilterChange}
                    sortOrder={sortOrder}
                    toggleSort={toggleSort}
                  />
                </thead>
                <tbody>
                  {paginatedData.map((row, index) => (
                    <VendorTableRow
                      key={row.vendorCode}
                      data={row}
                      index={startIndex + index}
                      onDelete={handleDeleteVendor}
                    />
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
              <button className="page-btn">«</button>

              <button
                className="page-btn"
                onClick={() =>
                  setCurrentPage((p) => Math.max(1, p - 1))
                }
              >
                ‹
              </button>

              <span className="page-number active">
                {currentPage}
              </span>

              <button
                className="page-btn"
                onClick={() =>
                  setCurrentPage((p) =>
                    endIndex < totalItems ? p + 1 : p
                  )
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
                <option value={30}>30</option>
                <option value={20}>20</option>
                <option value={10}>10</option>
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
  );
};

export default VendorTable;
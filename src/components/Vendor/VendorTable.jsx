import React, { useState } from "react";
import VendorTableHeader from "./VendorTableHeader";
import VendorTableRow from "./VendorTableRow";
import VendorPagination from "./VendorPagination";
import "./vendor.css";

const mockData = [
  {
    vendorName: "Shanghai Electric India Private Limited",
    vendorCode: "VNRK5961",
    authorizedPerson: "Bhanderi Himalay Ghanshyambhai",
    contact: "+91 9876543210",
    liveDeal: "02",
    totalDeal: "60",
  },
  {
    vendorName: "Tata Power Renewable Energy Ltd",
    vendorCode: "VNRK4821",
    authorizedPerson: "Rahul Sharma",
    contact: "+91 9123456780",
    liveDeal: "05",
    totalDeal: "40",
  },
  {
    vendorName: "Reliance Infrastructure Ltd",
    vendorCode: "VNRK7392",
    authorizedPerson: "Amit Patel",
    contact: "+91 9345678123",
    liveDeal: "03",
    totalDeal: "55",
  },
  {
    vendorName: "Larsen & Toubro Construction",
    vendorCode: "VNRK6512",
    authorizedPerson: "Sanjay Verma",
    contact: "+91 9988776655",
    liveDeal: "01",
    totalDeal: "30",
  },
  {
    vendorName: "Adani Green Energy Limited",
    vendorCode: "VNRK1945",
    authorizedPerson: "Vikram Singh",
    contact: "+91 9012345678",
    liveDeal: "04",
    totalDeal: "70",
  },
  {
    vendorName: "Siemens Energy India",
    vendorCode: "VNRK2843",
    authorizedPerson: "Deepak Nair",
    contact: "+91 9871203456",
    liveDeal: "02",
    totalDeal: "45",
  },
  {
    vendorName: "ABB India Limited",
    vendorCode: "VNRK3849",
    authorizedPerson: "Manish Gupta",
    contact: "+91 9123498765",
    liveDeal: "03",
    totalDeal: "50",
  },
  {
    vendorName: "BHEL Limited",
    vendorCode: "VNRK4720",
    authorizedPerson: "Prakash Kumar",
    contact: "+91 9098765432",
    liveDeal: "06",
    totalDeal: "90",
  },
  {
    vendorName: "JSW Energy Limited",
    vendorCode: "VNRK5934",
    authorizedPerson: "Karan Mehta",
    contact: "+91 9785612340",
    liveDeal: "02",
    totalDeal: "38",
  },
  {
    vendorName: "NTPC Limited",
    vendorCode: "VNRK6281",
    authorizedPerson: "Rohit Agarwal",
    contact: "+91 9654321876",
    liveDeal: "04",
    totalDeal: "65",
  },
  {
    vendorName: "Suzlon Energy Limited",
    vendorCode: "VNRK7345",
    authorizedPerson: "Ankit Jain",
    contact: "+91 9543218765",
    liveDeal: "01",
    totalDeal: "28",
  },
  {
    vendorName: "Sterling & Wilson Renewable Energy",
    vendorCode: "VNRK8124",
    authorizedPerson: "Nikhil Desai",
    contact: "+91 9432109876",
    liveDeal: "03",
    totalDeal: "48",
  },
  {
    vendorName: "Hindustan Power Projects",
    vendorCode: "VNRK9043",
    authorizedPerson: "Suresh Reddy",
    contact: "+91 9321456789",
    liveDeal: "05",
    totalDeal: "75",
  },
  {
    vendorName: "Azure Power Global Limited",
    vendorCode: "VNRK1012",
    authorizedPerson: "Arjun Malhotra",
    contact: "+91 9213456780",
    liveDeal: "02",
    totalDeal: "35",
  },
  {
    vendorName: "ReNew Energy Global Plc",
    vendorCode: "VNRK1189",
    authorizedPerson: "Varun Khanna",
    contact: "+91 9102345678",
    liveDeal: "07",
    totalDeal: "95",
  }
];

const VendorTable = ( ) => {
  const [vendors, setVendors] = useState(mockData);
  const [filters, setFilters] = useState({
    vendorName: "",
    vendorCode: "",
    authorizedPerson: "",
    contact: "",
  });

  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value });
  };

  const filteredData = vendors.filter((item) =>
    Object.keys(filters).every((key) =>
      item[key].toLowerCase().includes(filters[key].toLowerCase())
    )
  );

  const handleDeleteVendor = (code) => {
    setVendors(prev => prev.filter(v => v.vendorCode !== code));
  };

return (
  <div className="vendor-table-container">
    <VendorTableHeader
      filters={filters}
      onFilterChange={handleFilterChange}
    />

    <div className="vendor-table-body">
      {filteredData.map((row, index) => (
        <VendorTableRow
          key={row.vendorCode}
          data={row}
          index={index}
          onDelete={handleDeleteVendor}
        />
      ))}
    </div>

    <VendorPagination />
  </div>
);
};

export default VendorTable;

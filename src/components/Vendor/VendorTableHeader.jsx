import React from "react";
import { FiSearch, FiChevronUp, FiChevronDown } from "react-icons/fi";

const VendorTableHeader = ({ filters, onFilterChange }) => {
  return (
    <div className="vendor-table-header-wrapper">
      
      {/* HEADER TITLES */}
      <div className="vendor-table-header titles">
        <span>Sr no.</span>

<span className="sortable">
  <span className="sortable-label">Vendor Name</span>

  <span className="sortable-icons">
    <FiChevronUp />
    <FiChevronDown />
  </span>
</span>

        <span>Vendor Code</span>
        <span>Authorized Person</span>
        <span>Contact number</span>
        <span className="text-center">Live Deal</span>
        <span className="text-center">Total Deal</span>
        <span className="text-center">Action</span>
      </div>

      {/* SEARCH FILTERS */}
      <div className="vendor-table-header filters">
        <span />

        <div className="header-search">
          <FiSearch />
          <input
            placeholder="Search"
            value={filters.vendorName}
            onChange={(e) =>
              onFilterChange("vendorName", e.target.value)
            }
          />
        </div>

        <div className="header-search">
          <FiSearch />
          <input
            placeholder="Search"
            value={filters.vendorCode}
            onChange={(e) =>
              onFilterChange("vendorCode", e.target.value)
            }
          />
        </div>

        <div className="header-search">
          <FiSearch />
          <input
            placeholder="Search"
            value={filters.authorizedPerson}
            onChange={(e) =>
              onFilterChange("authorizedPerson", e.target.value)
            }
          />
        </div>

        <div className="header-search">
          <FiSearch />
          <input
            placeholder="Search"
            value={filters.contact}
            onChange={(e) =>
              onFilterChange("contact", e.target.value)
            }
          />
        </div>

        <span />
        <span />
        <span />
      </div>
    </div>
  );
};

export default VendorTableHeader;
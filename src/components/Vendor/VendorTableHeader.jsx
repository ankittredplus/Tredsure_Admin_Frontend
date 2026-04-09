import React from "react";
import { FiSearch, FiChevronUp, FiChevronDown } from "react-icons/fi";
import SortIcon from "../../assets/images/sort.png";

const VendorTableHeader = ({ filters, onFilterChange, sortOrder, toggleSort}) => {
  return (
    <>
      {/* HEADER ROW */}
      <tr className="th-row">
        <th>
          <div className="th-content">
            <span>Sr no.</span>
            <div className="th-spacer"></div>
          </div>
        </th>

        <th className="sortable" >
          <div className="th-content">
            <span className="th-label">
              Vendor Name
              <span className="sortable-icons">
                <img
                  src={SortIcon}
                  alt="sort"
                  className={`sort-img ${sortOrder}`}
                  onClick={toggleSort}
                />
              </span>
            </span>

            <div className="filter-input-wrapper">
              <FiSearch className="filter-icon" />
              <input
                className="table-filter"
                placeholder="Search"
                value={filters.vendorName}
                onChange={(e) =>
                  onFilterChange("vendorName", e.target.value)
                }
              />
            </div>
          </div>
        </th>

        <th>
          <div className="th-content">
            <span>Vendor Code</span>
            <div className="filter-input-wrapper">
              <FiSearch className="filter-icon" />
              <input
                className="table-filter"
                placeholder="Search"
                value={filters.vendorCode}
                onChange={(e) =>
                  onFilterChange("vendorCode", e.target.value)
                }
              />
            </div>
          </div>
        </th>

        <th>
          <div className="th-content">
            <span>Authorized Person</span>
            <div className="filter-input-wrapper">
              <FiSearch className="filter-icon" />
              <input
                className="table-filter"
                placeholder="Search"
                value={filters.authorizedPerson}
                onChange={(e) =>
                  onFilterChange("authorizedPerson", e.target.value)
                }
              />
            </div>
          </div>
        </th>

        <th>
          <div className="th-content">
            <span>Contact number</span>
            <div className="filter-input-wrapper">
              <FiSearch className="filter-icon" />
              <input
                className="table-filter"
                placeholder="Search"
                value={filters.contact}
                onChange={(e) =>
                  onFilterChange("contact", e.target.value)
                }
              />
            </div>
          </div>
        </th>

        <th>
          <div className="th-content">
            <span>Live Deal</span>
            <div className="th-spacer"></div>
          </div>
        </th>

        <th>
          <div className="th-content">
            <span>Total Deal</span>
            <div className="th-spacer"></div>
          </div>
        </th>

        <th>
          <div className="th-content">
            <span>Action</span>
            <div className="th-spacer"></div>
          </div>
        </th>
      </tr>
    </>
  );
};

export default VendorTableHeader;
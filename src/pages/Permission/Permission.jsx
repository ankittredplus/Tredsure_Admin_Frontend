import "@pages/Investor/StandardInvestor/StandardInvestor.css";
import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import "./Permission.css";
import { UserContext } from "../../context/UserContext";
import SearchIcon from "../../assets/images/search.png";
import DeleteIcon from "../../assets/images/delete.png";
import { hasPermission } from "../../utils/hasPermission";

const Permission = () => {
  const navigate = useNavigate();
  const { currentUser, users, deleteUser } = useContext(UserContext);
  const [userFilter, setUserFilter] = useState("");
  const [emailFilter, setEmailFilter] = useState("");
  const [designationFilter, setDesignationFilter] = useState("");
  const [mobileFilter, setMobileFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(15);
  
  const filteredData = (users || []).filter((item) => {
    return (
      (item.user || item?.name || "").toLowerCase().includes(userFilter?.toLowerCase() || "") &&
      (item.email || "").toLowerCase().includes(emailFilter?.toLowerCase() || "") &&
      (item.designation || "").toLowerCase().includes(designationFilter?.toLowerCase() || "") &&
      (item.mobile || "").includes(mobileFilter || "")
    );
  });

  // ================= PAGINATION =================
  const totalItems = filteredData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const paginatedData = filteredData.slice(startIndex, endIndex);

  return (
    <div className="standard-investor-page">
      <div className="page-wrapper">
        <div className="vendor-table-container">
          <div className="page-wrapper">
            <div className="si-table-scroll-outer">
              <div className="si-table-card" >
                <table>
                  <thead>
                    <tr className="th-row">
                      <th>
                        <div className="th-content">
                          <span>Sr no.</span>
                        </div>
                      </th>

                      <th>
                        <div className="th-content">
                          <span>User Name</span>
                          <div className="filter-input-wrapper">
                            <img src={SearchIcon} className="filter-icon" />
                            <input
                              className="table-filter"
                              placeholder="Search"
                              value={userFilter}
                              onChange={(e) => setUserFilter(e.target.value)}
                            />
                          </div>
                        </div>
                      </th>

                      <th>
                        <div className="th-content">
                          <span>Mail ID</span>
                          <div className="filter-input-wrapper">
                            <img src={SearchIcon} className="filter-icon" />
                            <input
                              className="table-filter"
                              placeholder="Search"
                              value={emailFilter}
                              onChange={(e) => setEmailFilter(e.target.value)}
                            />
                          </div>
                        </div>
                      </th>

                      <th>
                        <div className="th-content">
                          <span>Designation</span>
                          <div className="filter-input-wrapper">
                            <img src={SearchIcon} className="filter-icon" />
                            <input
                              className="table-filter"
                              placeholder="Search"
                              value={designationFilter}
                              onChange={(e) =>
                                setDesignationFilter(e.target.value)
                              }
                            />
                          </div>
                        </div>
                      </th>

                      <th>
                        <div className="th-content">
                          <span>Mobile Number</span>
                          <div className="filter-input-wrapper">
                            <img src={SearchIcon} className="filter-icon" />
                            <input
                              className="table-filter"
                              placeholder="Search"
                              value={mobileFilter}
                              onChange={(e) => setMobileFilter(e.target.value)}
                            />
                          </div>
                        </div>
                      </th>

                      <th>
                        <div className="th-content">
                          <span>Action</span>
                        </div>
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {paginatedData.map((item, i) => (
                      <tr key={item.srNo}>
                        <td>{item.srNo}</td>
                        <td>{item.user || item.name}</td>
                        <td>{item.email}</td>
                        <td>{item.designation}</td>
                        <td>{item.mobile}</td>
                        <td>
                          <div className="action-cell">
                            {item.designation !== "Super Admin" && (
                              <button
                                className="view-btn"
                                onClick={() =>
                                  navigate("/permission/useraccess", { state: item })
                                }
                              >
                                Manage Access
                              </button>
                            )}
                            {item.designation !== "Super Admin" &&
                              hasPermission(currentUser, "Permission", "delete") && (
                                <img
                                  src={DeleteIcon}
                                  alt="delete"
                                  className="action-icon"
                                  onClick={() => deleteUser(item.srNo)}
                                />
                              )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="si-pagination">
              {/* LEFT SIDE WRAPPER */}
              <div className="si-pagination-left">
                <div className="pagination-controls">
                  <button className="page-btn" onClick={() => setCurrentPage(1)}>«</button>

                  <button
                    className="page-btn"
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  >
                    ‹
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => (
                    <button
                      key={i}
                      className={`page-btn ${currentPage === i + 1 ? "active" : ""}`}
                      onClick={() => setCurrentPage(i + 1)}
                    >
                      {i + 1}
                    </button>
                  ))}

                  <button
                    className="page-btn"
                    onClick={() =>
                      setCurrentPage((p) => Math.min(totalPages, p + 1))
                    }
                  >
                    ›
                  </button>

                  <button
                    className="page-btn"
                    onClick={() =>
                      setCurrentPage(Math.ceil(totalItems / itemsPerPage))
                    }
                  >
                    »
                  </button>
                </div>

                <div className="items-per-page">
                  <select
                    value={itemsPerPage}
                    onChange={(e) => {
                      setItemsPerPage(Number(e.target.value));
                      setCurrentPage(1);
                    }}
                  >
                    <option value={15}>15</option>
                    <option value={20}>20</option>
                    <option value={30}>30</option>
                    <option value={40}>40</option>
                    <option value={50}>50</option>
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
      </div>
    </div>
  );
};

export default Permission;
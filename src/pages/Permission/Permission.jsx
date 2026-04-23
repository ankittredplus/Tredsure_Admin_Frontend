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
  const filteredData = (users || []).filter((item) => {
    return (
      (item.user || item?.name || "").toLowerCase().includes(userFilter?.toLowerCase() || "") &&
      (item.email || "").toLowerCase().includes(emailFilter?.toLowerCase() || "") &&
      (item.designation || "").toLowerCase().includes(designationFilter?.toLowerCase() || "") &&
      (item.mobile || "").includes(mobileFilter || "")
    );
  });

  return (
    <div className="standard-investor-page">
      <div className="si-table-card">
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
            {filteredData.map((item, i) => (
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
  );
};

export default Permission;
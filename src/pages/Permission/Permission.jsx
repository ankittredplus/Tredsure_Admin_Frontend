import "../Investor/StandardInvestor.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Permission.css";
import SearchIcon from "../../assets/images/search.png";
import DeleteIcon from "../../assets/images/delete.png";

const Permission = () => {
  const navigate = useNavigate();
  const [userFilter, setUserFilter] = useState("");
  const [emailFilter, setEmailFilter] = useState("");
  const [designationFilter, setDesignationFilter] = useState("");
  const [mobileFilter, setMobileFilter] = useState("");

  const [tableData, setTableData] = useState([
    {
      srNo: "01",
      user: "Amit Shah",
      email: "amit.shah@gmail.com",
      designation: "Manager",
      mobile: "9876543210",
    },
    {
      srNo: "02",
      user: "Priya Mehta",
      email: "priya.mehta@gmail.com",
      designation: "HR",
      mobile: "9123456780",
    },
    {
      srNo: "03",
      user: "Rahul Patel",
      email: "rahul.patel@gmail.com",
      designation: "Accountant",
      mobile: "9988776655",
    },
    {
      srNo: "04",
      user: "Neha Jain",
      email: "neha.jain@gmail.com",
      designation: "Admin",
      mobile: "9090909090",
    },
    {
      srNo: "05",
      user: "Karan Verma",
      email: "karan.verma@gmail.com",
      designation: "Executive",
      mobile: "8877665544",
    },
    {
      srNo: "06",
      user: "Sneha Iyer",
      email: "sneha.iyer@gmail.com",
      designation: "Team Lead",
      mobile: "7766554433",
    },
    {
      srNo: "07",
      user: "Vikas Gupta",
      email: "vikas.gupta@gmail.com",
      designation: "Developer",
      mobile: "6655443322",
    },
  ]);

  const filteredData = tableData.filter(
    (item) =>
      item.user.toLowerCase().includes(userFilter.toLowerCase()) &&
      item.email.toLowerCase().includes(emailFilter.toLowerCase()) &&
      item.designation
        .toLowerCase()
        .includes(designationFilter.toLowerCase()) &&
      item.mobile.includes(mobileFilter)
  );

   const handleDelete = (srNo) => {
     const updatedData = tableData.filter((item) => item.srNo !== srNo);
      setTableData(updatedData);
   };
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
              <tr key={i}>
                <td>{item.srNo}</td>
                <td>{item.user}</td>
                <td>{item.email}</td>
                <td>{item.designation}</td>
                <td>{item.mobile}</td>
                <td>
                  <div className="action-cell">
                    <button className="view-btn" onClick={() => navigate("/permission/useraccess")}>Manage Access</button>                           
                    <img
                      src={DeleteIcon}
                      alt="delete"
                      className="action-icon"
                      onClick={() => handleDelete(item.srNo)}
                    />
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
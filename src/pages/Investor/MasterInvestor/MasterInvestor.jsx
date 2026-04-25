// StandardInvestor.jsx
import "../StandardInvestor/StandardInvestor.css";
import "./MasterInvestor.css"
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import SortIcon from "@assets/images/sort.png";
import EditIcon from "@assets/images/edit.png";
import DeleteIcon from "@assets/images/delete.png";
import InvestorIcon from "@assets/images/investorIcon.png";
import DownwardArrow from "@assets/images/downwardarrow.png"

const MasterInvestor = () => {
  const [showReferralModal, setShowReferralModal] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedPerson, setSelectedPerson] = useState(null);
  const recipients = [
    "Aarav Sharma",
    "Ananya Iyer",
    "Rohit Verma",
    "Priya Mehta",
    "Vikram Singh",
    "Neha Kapoor",
    "Siddharth Jain",
    "Kavya Reddy",
    "Aditya Deshmukh",
    "Sneha Patil",
  ];
  const popoverRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        showReferralModal &&
        popoverRef.current &&
        !popoverRef.current.contains(event.target)
      ) {
        setShowReferralModal(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showReferralModal]);
  const filteredRecipients = recipients.filter(name =>
    name.toLowerCase().includes(search.toLowerCase())
  );
  const navigate = useNavigate();
  const [fromDate, setFromDate] = useState(new Date(2025, 10, 1));
  const [toDate, setToDate] = useState(new Date(2025, 10, 30));
  const [sortOrder, setSortOrder] = useState("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(250);
  const [sortField, setSortField] = useState("portfolioAmount");
  const toggleSort = (field) => {
    if (sortField === field) {
      setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };
  const [data, setData] = useState([
    {
      srNo: "01",
      masterName: "Kirtikumar Varsani",
      portfolioAmount: "₹5,00,00,000.56",
      masterCommission: "₹25,00,000.00",
      platformFee: "₹5,00,000.00",
      totalInvestors: 20,
      totalTds: "₹2,50,000.00",
      contactNumber: "+91 9878456232",
    },
    {
      srNo: "02",
      masterName: "Aarav Sharma",
      portfolioAmount: "₹3,20,50,000.00",
      masterCommission: "₹18,40,000.00",
      platformFee: "₹3,80,000.00",
      totalInvestors: 15,
      totalTds: "₹1,80,000.00",
      contactNumber: "+91 9823456712",
    },
    {
      srNo: "03",
      masterName: "Ananya Iyer",
      portfolioAmount: "₹7,80,00,000.00",
      masterCommission: "₹40,00,000.00",
      platformFee: "₹7,00,000.00",
      totalInvestors: 32,
      totalTds: "₹3,20,000.00",
      contactNumber: "+91 9012345678",
    },
    {
      srNo: "04",
      masterName: "Rohit Verma",
      portfolioAmount: "₹1,90,75,000.00",
      masterCommission: "₹10,20,000.00",
      platformFee: "₹2,10,000.00",
      totalInvestors: 10,
      totalTds: "₹95,000.00",
      contactNumber: "+91 9988776655",
    },
    {
      srNo: "05",
      masterName: "Priya Mehta",
      portfolioAmount: "₹4,60,00,000.00",
      masterCommission: "₹22,50,000.00",
      platformFee: "₹4,60,000.00",
      totalInvestors: 18,
      totalTds: "₹2,20,000.00",
      contactNumber: "+91 9876501234",
    },
    {
      srNo: "06",
      masterName: "Vikram Singh",
      portfolioAmount: "₹6,10,00,000.00",
      masterCommission: "₹30,00,000.00",
      platformFee: "₹6,10,000.00",
      totalInvestors: 25,
      totalTds: "₹3,00,000.00",
      contactNumber: "+91 9765432109",
    },
    {
      srNo: "07",
      masterName: "Neha Kapoor",
      portfolioAmount: "₹2,45,00,000.00",
      masterCommission: "₹12,20,000.00",
      platformFee: "₹2,45,000.00",
      totalInvestors: 12,
      totalTds: "₹1,10,000.00",
      contactNumber: "+91 9123456789",
    },
    {
      srNo: "08",
      masterName: "Siddharth Jain",
      portfolioAmount: "₹8,90,00,000.00",
      masterCommission: "₹45,00,000.00",
      platformFee: "₹8,90,000.00",
      totalInvestors: 40,
      totalTds: "₹4,50,000.00",
      contactNumber: "+91 9345678123",
    },
    {
      srNo: "09",
      masterName: "Kavya Reddy",
      portfolioAmount: "₹3,75,00,000.00",
      masterCommission: "₹17,50,000.00",
      platformFee: "₹3,75,000.00",
      totalInvestors: 16,
      totalTds: "₹1,75,000.00",
      contactNumber: "+91 9871234567",
    },
    {
      srNo: "10",
      masterName: "Aditya Deshmukh",
      portfolioAmount: "₹9,20,00,000.00",
      masterCommission: "₹50,00,000.00",
      platformFee: "₹9,20,000.00",
      totalInvestors: 45,
      totalTds: "₹5,00,000.00",
      contactNumber: "+91 9988001122",
    },
    {
      srNo: "11",
      masterName: "Sneha Patil",
      portfolioAmount: "₹1,25,00,000.00",
      masterCommission: "₹6,50,000.00",
      platformFee: "₹1,25,000.00",
      totalInvestors: 8,
      totalTds: "₹60,000.00",
      contactNumber: "+91 9090909090",
    },
    {
      srNo: "12",
      masterName: "Rahul Nair",
      portfolioAmount: "₹5,75,00,000.00",
      masterCommission: "₹28,00,000.00",
      platformFee: "₹5,75,000.00",
      totalInvestors: 22,
      totalTds: "₹2,80,000.00",
      contactNumber: "+91 9191919191",
    },
    {
      srNo: "13",
      masterName: "Pooja Shah",
      portfolioAmount: "₹2,80,00,000.00",
      masterCommission: "₹14,00,000.00",
      platformFee: "₹2,80,000.00",
      totalInvestors: 14,
      totalTds: "₹1,40,000.00",
      contactNumber: "+91 9222222222",
    },
    {
      srNo: "14",
      masterName: "Kunal Agarwal",
      portfolioAmount: "₹6,50,00,000.00",
      masterCommission: "₹32,00,000.00",
      platformFee: "₹6,50,000.00",
      totalInvestors: 28,
      totalTds: "₹3,10,000.00",
      contactNumber: "+91 9333333333",
    },
    {
      srNo: "15",
      masterName: "Divya Bhatt",
      portfolioAmount: "₹4,10,00,000.00",
      masterCommission: "₹20,00,000.00",
      platformFee: "₹4,10,000.00",
      totalInvestors: 19,
      totalTds: "₹2,00,000.00",
      contactNumber: "+91 9444444444",
    },
  ]);
  const handleDelete = (srNo) => {
    setData((prev) => prev.filter((item) => item.srNo !== srNo));
  };
  const getNumericValue = (value) => {
    return parseFloat(value.replace(/[₹,]/g, ""));
  };
  const filteredInvestors = data;
  const sortedInvestors = [...filteredInvestors].sort((a, b) => {
    let val1 = a[sortField];
    let val2 = b[sortField];

    if (
      sortField === "portfolioAmount" ||
      sortField === "masterCommission" ||
      sortField === "platformFee"
    ) {
      val1 = getNumericValue(val1);
      val2 = getNumericValue(val2);
    }

    if (sortField === "masterName") {
      return sortOrder === "asc"
        ? val1.localeCompare(val2)
        : val2.localeCompare(val1);
    }

    return sortOrder === "asc" ? val1 - val2 : val2 - val1;
  });
  const totalItems = sortedInvestors.length;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const paginatedInvestors = sortedInvestors.slice(startIndex, endIndex);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  useEffect(() => {
    const openModal = (e) => {
      const rect = e.detail;

      const modalWidth = 320; 

      const left = rect.left + rect.width / 2 - modalWidth / 2;

      setPosition({
        top: rect.bottom + 10, 
        left: left,
      });

      setShowReferralModal((prev) => !prev);
    };

    window.addEventListener("openMasterModal", openModal);

    return () => {
      window.removeEventListener("openMasterModal", openModal);
    };
  }, []);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const handleEdit = (item) => {
    navigate("/investor/details/master", {
      state: { mode: "edit", investor: item, type: "master" }
    });
  };

  const handleView = (item) => {
    navigate("/investor/details/master", {
      state: { mode: "view", investor: item, type: "master" }
    });
  };

  return (
    <div className="standard-investor-page master-investor-page">

      {/* HEADER */}
      <div className="si-header">
        <div className="si-left">
        </div>

        {/* DATE FILTERS */}
        <div className="si-date-filters">

          {/* Row 1 */}
          <div className="date-title">Select Date</div>

          {/* Row 2 */}
          <div className="date-row">

            <div className="date-field">
              <span className="date-label">From</span>
              <div className="date-input-wrapper">
                <DatePicker
                  selected={fromDate}
                  onChange={(date) => setFromDate(date)}
                  dateFormat="dd MMMM, yyyy"
                  className="date-input"
                />
                <img src={DownwardArrow} alt="" className="date-input-icon" />
              </div>
            </div>

            <div className="date-field">
              <span className="date-label">To</span>
              <div className="date-input-wrapper">
                <DatePicker
                  selected={toDate}
                  onChange={(date) => setToDate(date)}
                  dateFormat="dd MMMM, yyyy"
                  className="date-input"
                />
                <img src={DownwardArrow} alt="" className="date-input-icon" />
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* TABLE + PAGINATION */}
      <div className="page-wrapper">
        <div className="vendor-table-container">
          <div className="page-wrapper">

            <div className="si-table-scroll-outer">
              <div className="si-table-card">
                <table>
                  <thead>
                    <tr className="th-row">
                      <th>
                        <div className="th-content">
                          <span>Sr no.</span>
                          <div className="th-spacer"></div>
                        </div>
                      </th>

                      <th className="sortable" onClick={() => toggleSort("masterName")}>
                        <div className="th-content sortable-header">
                          <span>Master Name</span>
                          <img src={SortIcon} alt="sort" className={`sort-img ${sortOrder}`} />
                        </div>
                      </th>

                      <th className="sortable" onClick={() => toggleSort("portfolioAmount")}>
                        <div className="th-content sortable-header">
                          <span>Portfolio Amount</span>
                          <img src={SortIcon} alt="sort" className={`sort-img ${sortOrder}`} />
                        </div>
                      </th>

                      <th className="sortable" onClick={() => toggleSort("masterCommission")}>
                        <div className="th-content sortable-header">
                          <span>Master Commission</span>
                          <img src={SortIcon} alt="sort" className={`sort-img ${sortOrder}`} />
                        </div>
                      </th>

                      <th className="sortable" onClick={() => toggleSort("platformFee")}>
                        <div className="th-content sortable-header">
                          <span>Platform Fee</span>
                          <img src={SortIcon} alt="sort" className={`sort-img ${sortOrder}`} />
                        </div>
                      </th>
                      <th>
                        <div className="th-content">
                          <span>Total Investors</span>
                          <div className="th-spacer"></div>
                        </div>
                      </th>

                      <th>
                        <div className="th-content">
                          <span>Total TDS</span>
                          <div className="th-spacer"></div>
                        </div>
                      </th>

                      <th>
                        <div className="th-content">
                          <span>Contact Number</span>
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
                  </thead>

                  <tbody>
                    {paginatedInvestors.map((item, i) => (
                      <tr key={i}>
                        <td>{item.srNo}</td>
                    
                        {/* <td className="investor-link"> */}
                        <td>
                          {item.masterName}
                        </td>
                    
                        <td>{item.portfolioAmount}</td>
                        <td>{item.masterCommission}</td>
                        <td>{item.platformFee}</td>
                        <td>{item.totalInvestors}</td>
                        <td>{item.totalTds}</td>
                        <td>{item.contactNumber}</td>
                    
                        <td className="action-cell">
                          <img
                            src={EditIcon}
                            alt="edit"
                            className="action-icon"
                            onClick={() => handleEdit(item)}
                          />
                          <span
                            className="view-icon"
                            onClick={() => handleView(item)}
                            style={{ cursor: "pointer" }}
                          >
                            👁
                          </span>
                          <img
                            src={DeleteIcon}
                            alt="delete"
                            className="action-icon"
                            onClick={() => handleDelete(item.srNo)}
                          />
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
                    <button className="page-btn">«</button>
                    <button
                      className="page-btn"
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    >
                      ‹
                    </button>
                    <span className="page-number active">{currentPage}</span>
                    <button
                      className="page-btn"
                      onClick={() =>
                        setCurrentPage((p) => (endIndex < totalItems ? p + 1 : p))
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
                      <option value={25}>25</option>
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
      </div>

      {showReferralModal && (
        <div
          ref={popoverRef}
          className="referral-modal"
          style={{
            position: "fixed",
            top: position.top,
            left: position.left,
            zIndex: 2000,
          }}
        >
          <h3>Assign as Master Investor</h3>
          <p className="modal-subtitle">Select Investor</p>

          <input
            className="recipient-search"
            placeholder="Search Investor Name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="recipient-list">
            {filteredRecipients.map((name) => (
              <div
                key={name}
                className={`recipient-item ${selectedPerson === name ? "selected" : ""
                  }`}
                onClick={() => setSelectedPerson(name)}
              >
                {name}
                <span
                  className={`radio ${selectedPerson === name ? "radio-filled" : ""
                    }`}
                />
              </div>
            ))}
          </div>

          <div className="modal-actions">
            <button
              className="add-person-btn"
              onClick={() => {
                setShowReferralModal(false);     // close first modal
                setShowConfirmModal(true);       // open second modal
              }}
              disabled={!selectedPerson}
            >
              Assign
            </button>

            <button
              className="modal-cancel"
              onClick={() => setShowReferralModal(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}     
      {showConfirmModal && (
        <div className="referral-modal" style={{
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          zIndex: 3000,
        }}>

          <h2 style={{
            textAlign: "center", marginBottom: "10px", fontWeight: "bold", fontSize: "24px"
          }}>
            Make Master Investor?
          </h2>

          <p style={{ textAlign: "center", marginBottom: "20px", lineHeight: "1.5" }}>
            You are about to assign this investor as a Master Investor.
            This will allow them to onboard and manage their own sub-investors.
          </p>

          <div
            className="recipient-item selected"
            style={{ justifyContent: "flex-start", gap: "10px" }}
          >
            <img
              src={InvestorIcon}
              alt="investor"
              style={{ width: "16px", height: "16px" }}
            />
            {selectedPerson}
          </div>

          <div className="modal-actions">
            <button
              className="add-person-btn"
              onClick={() => {
                setShowConfirmModal(false);
                setSelectedPerson(null);
              }}
            >
              Confirm
            </button>

            <button
              className="modal-cancel"
              onClick={() => setShowConfirmModal(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default MasterInvestor;

import "./MasterInvestor.css";
import { useState } from "react";

const MasterInvestor = () => {
  const [data] = useState([1, 2, 3]);

  return (
    <div className="master-investor-page">

      {/* Header */}
      <div className="mi-header">
        <div className="mi-date-card">
          <p>Select Date</p>
          <div className="mi-date-inputs">
            <input type="date" />
            <input type="date" />
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="mi-table-wrapper">
        <table className="mi-table">
          <thead>
            <tr>
              <th>Sr no.</th>
              <th>Master Name</th>
              <th>Portfolio Amount</th>
              <th>Master Commission</th>
              <th>Platform Fee</th>
              <th>Total Investors</th>
              <th>Total TDS</th>
              <th>Contact Number</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item, index) => (
              <tr key={index}>
                <td>0{item}</td>
                <td>Kirtikumar Varsani</td>
                <td>₹5,00,00,000.56</td>
                <td>₹5,00,00,000.56</td>
                <td>₹5,00,00,000.56</td>
                <td>20</td>
                <td>₹5,00,00,000.56</td>
                <td>+91 9878456232</td>
                <td>
                  <div className="mi-actions">
                    <button>✏</button>
                    <button>👁</button>
                    <button className="danger">🗑</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="mi-pagination">
        <div className="mi-pages">
          <button>{'<<'}</button>
          <button className="active">1</button>
          <button>2</button>
          <button>{'>>'}</button>
        </div>

        <div className="mi-items">
          <select>
            <option>50</option>
            <option>100</option>
          </select>
          <span>Items Per Page</span>
        </div>
      </div>

    </div>
  );
};

export default MasterInvestor;
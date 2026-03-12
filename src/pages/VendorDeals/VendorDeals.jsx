import React from "react";
import { useNavigate } from "react-router-dom";
import "./VendorDeals.css";

const mockDeals = Array.from({ length: 12 }).map((_, i) => ({
  id: i + 1,
  date: "03/11/2025",
  invoiceBy: "Dinjan Infotech Private Limited",
  invoiceNo: "REL/VTPL/502/2024",
  dealAmount: "₹40,00,000",
  soldAmount: "₹40,00,000",
  unsoldAmount: "₹40,00,000",
}));

const VendorDeals = () => {
  const navigate = useNavigate();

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
                  <span>Date of Deal</span>
                  <span>Invoice raised by</span>
                  <span>Invoice No.</span>
                  <span className="text-right">Deal Amount</span>
                  <span className="text-right">Sold Amount</span>
                  <span className="text-right">Unsold Amount</span>
                </div>

                {mockDeals.map((deal) => (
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

          {/* ✅ PAGINATION MOVED INSIDE CARD */}
          <div className="deals-pagination">

            <div className="pagination-left">
              <button className="icon-btn">«</button>
              <button className="icon-btn">‹</button>

              <div className="pages">
                <span className="active">1</span>
                <span>2</span>
                <span>3</span>
                <span>…</span>
                <span>5</span>
              </div>

              <button className="icon-btn">›</button>
              <button className="icon-btn">»</button>
            </div>

            <div className="pagination-right">
              <select>
                <option>50</option>
                <option>25</option>
                <option>100</option>
              </select>

              <span>Items Per Page</span>

              <div className="page-info">50/248</div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default VendorDeals;
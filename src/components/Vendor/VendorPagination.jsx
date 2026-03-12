import React from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const VendorPagination = () => {
  return (
    <div className="vendor-pagination">
      
      <div className="pages">
        <span className="page-nav">
          <FiChevronLeft />
        </span>

        <span className="page active">1</span>
        <span className="page">2</span>
        <span className="page">3</span>
        <span className="page muted">…</span>
        <span className="page">5</span>

        <span className="page-nav">
          <FiChevronRight />
        </span>
      </div>

      <div className="page-size">
        <span className="page page-active">50</span>
        <span className="muted">Items per page</span>
      </div>

    </div>
  );
};

export default VendorPagination;

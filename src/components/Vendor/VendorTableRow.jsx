import React from "react";
import VendorActions from "./VendorActions";

const VendorTableRow = ({ data, index, onDelete}) => {
  console.log(data);
  return (
    <div className="vendor-table-row">
      <span className="muted">{index + 1}</span>
      <span className="vendor-name">{data.vendorName}</span>
      <span className="muted">{data.vendorCode}</span>
      <span>{data.authorizedPerson}</span>
      <span className="muted">{data.contact}</span>
      <span style={{ textAlign: "center" }}>{data.liveDeal}</span>
      <span style={{ textAlign: "center" }}>{data.totalDeal}</span>
      <VendorActions
        vendorId={data.vendorCode}
        onDelete={onDelete}
      />
    </div>
  );
};

export default VendorTableRow;

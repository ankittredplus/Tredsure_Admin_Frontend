import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import VendorActions from "./VendorActions";

const VendorTableRow = ({ data, index, onDelete }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const match = location.pathname.match(
    /vendor\/(assured-vendors|unassured-vendors|blacklisted-vendors)/
  );
  const vendorType = match ? match[1] : "assured-vendors";

  return (
    <tr>
      <td>{index + 1}</td>
      <td
        className="investor-link"
        onClick={() =>
          navigate(`/vendor/${vendorType}/${data.vendorCode}`)
        }
      >
        {data.vendorName}
      </td>
      <td>{data.vendorCode}</td>
      <td>{data.authorizedPerson}</td>
      <td>{data.contact}</td>
      <td>{data.liveDeal}</td>
      <td>{data.totalDeal}</td>
      <td className="action-cell">
        <VendorActions
          vendorId={data.vendorCode}
          onDelete={onDelete}
        />
      </td>
    </tr>
  );
};

export default VendorTableRow;
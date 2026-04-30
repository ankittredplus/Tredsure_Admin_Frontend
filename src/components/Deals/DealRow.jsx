import { useNavigate } from "react-router-dom";
import DeleteIcon from "../../assets/images/delete.png";
import EditIcon from "../../assets/images/edit.png";
import "../../styles/Deals.css";

const DealRow = ({ item, type, onDelete }) => {
  const navigate = useNavigate();

  return (
    <tr className={item.isAssured ? "assured-row" : "unassured-row"}>
      <td>{item.srNo}</td>

      <td
      className="investor-link"
      // onClick={() =>
      //     navigate(`/deals/${type}/detail/${item.id}`, {
      //     state: { mode: "view", deal: item },
      //   })
      // }
      >
        {item.name}
      </td>

      <td>{item.dateOfDeal}</td>

      {/* PRESENT */}
      {type === "present" && (
        <>
          <td>₹ {item.dealAmount?.toLocaleString()}</td>
          <td>₹ {item.unsoldAmount?.toLocaleString()}</td>
          <td>₹ {item.soldAmount?.toLocaleString()}</td>
          <td>{item.repaymentDate}</td>
          <td>{item.investorCount}</td>
          <td>{item.expiryDays}</td>
          <td>{item.dealDays}</td>
        </>
      )}

      {/* ✅ PAST */}
      {type === "past" && (
        <>
          <td>{item.disbursalDate}</td>
          <td>₹ {item.investedAmount?.toLocaleString()}</td>
          <td>{item.investorCount}</td>
          <td>₹ {item.referralAmount?.toLocaleString()}</td>
          <td>₹ {item.tdsAmount?.toLocaleString()}</td>
          <td>₹ {item.netProfit?.toLocaleString()}</td>
          <td>₹ {item.platformFees?.toLocaleString()}</td>
        </>
      )}

      {/* ✅ FUTURE */}
      {type === "future" && (
        <>
          <td>₹ {item.dealAmount?.toLocaleString()}</td>
          <td>{item.grossInt}%</td>
          <td>{item.netInt}%</td>
          <td>{item.referred}%</td>
          <td>{item.platformFees}%</td>
          <td>{item.repaymentDate}</td>
          <td>{item.expiryDate}</td>
        </>
      )}

      <td className="action-cell">

        {/* ✅ FUTURE → Edit + View + Delete */}
        {type === "future" && (
          <img
            src={EditIcon}
            alt="edit"
            className="action-icon"
            onClick={() =>
              navigate("/deals/create", {
                state: { from: "future", deal: item },
              })
            }
          />
        )}

        {/* ✅ VIEW (ALL TYPES) */}
        <span
          className="view-icon"
          onClick={() =>
            navigate(`/deals/${type}/detail/${item.id}`, {
              state: { mode: "view", deal: item },
            })
          }
        >
          👁
        </span>

        {/* ✅ DELETE → only for present & future */}
        {(type === "present" || type === "future") && (
          <img
            src={DeleteIcon}
            alt="delete"
            className="action-icon"
            onClick={() => onDelete(item.id)}
          />
        )}

      </td>
    </tr>
  );
};

export default DealRow;
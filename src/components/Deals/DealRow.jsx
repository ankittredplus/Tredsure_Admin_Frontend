import { useNavigate } from "react-router-dom";
import DeleteIcon from "../../assets/images/delete.png";
import "../../styles/Deals.css";

const DealRow = ({ item, type, onDelete }) => {
    const navigate = useNavigate();
  return (
    <tr className={item.isAssured ? "assured-row" : "unassured-row"}>
      <td>{item.srNo}</td>
      <td
        className="investor-link"
        onClick={() =>
                  navigate(`/deals/deal-detail/${item.id}`, {
          state: { deal: item },
        })
        }
      >
        {item.name}
      </td>
      <td>{item.dateOfDeal}</td>
      <td>₹ {item.dealAmount.toLocaleString()}</td> 
      <td>₹ {item.unsoldAmount.toLocaleString()}</td> 
      <td>₹ {item.soldAmount.toLocaleString()}</td>
      <td>{item.repaymentDate}</td>
      <td>{item.investorCount}</td>
      <td>{item.expiryDays}</td>
      <td>{item.dealDays}</td>

      <td className="action-cell">
        <span
          className="view-icon"
          onClick={() =>
            navigate(`/deals/deal-detail/${item.id}`, {
            state: { deal: item },
          })
          }
        >
          👁
        </span>
        <img
          src={DeleteIcon}
          alt="delete"
          className="action-icon"
          onClick={() => onDelete(item.id)}
        />
      </td>
    </tr>
  );
};

export default DealRow;
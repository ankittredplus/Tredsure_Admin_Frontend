import { useParams, Navigate } from "react-router-dom";
import DealsTable from "../../components/Deals/DealsTable"; 
import useDeals from "../../hooks/useDeals";

const DealsListing = () => {
  const { type } = useParams();

  // fallback if wrong URL
  if (!["present", "past", "future"].includes(type)) {
    return <Navigate to="/deals/present" replace />;
  }

  const deals = useDeals(type);

  return (
    <div className="standard-investor-page">
      <DealsTable data={deals} type={type} />
    </div>
  );
};

export default DealsListing;
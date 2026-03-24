import { useParams, useLocation, useNavigate } from "react-router-dom";

const DealDetail = () => {
  const { id, type } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const mode = location.state?.mode || "view";
  const deal = location.state?.deal;

  if (!deal) {
    return <div style={{ color: "white" }}>No Deal Data Found</div>;
  }

  return (
    <div className="standard-investor-page">
      <h2>Deal Detail</h2>

      <p><strong>ID:</strong> {id}</p>
      <p><strong>Name:</strong> {deal.name}</p>
      <p><strong>Amount:</strong> {deal.dealAmount}</p>
      <p><strong>Status:</strong> {type}</p>

      <p><strong>Mode:</strong> {mode}</p>

      <button onClick={() => navigate(-1)}>Back</button>
    </div>
  );
};

export default DealDetail;
import { useNavigate } from "react-router-dom";

const DealsTabs = ({ active }) => {
  const navigate = useNavigate();

  const tabs = ["present", "past", "future"];

  return (
    <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => navigate(`/deals/${tab}`)}
          style={{
            background: active === tab ? "#4cafef" : "#222",
            color: "#fff",
            padding: "8px 16px",
            borderRadius: "8px",
          }}
        >
          {tab.toUpperCase()}
        </button>
      ))}
    </div>
  );
};

export default DealsTabs;
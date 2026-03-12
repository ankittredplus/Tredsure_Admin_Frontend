import React from "react";

const LivePreviewCard = () => {
  return (
    <div className="broadcast-card">
      <h3 style={{ marginBottom: "16px", color: "#22c55e" }}>
        Live Preview Card
      </h3>

      <div
        style={{
          background: "#fff",
          borderRadius: "16px",
          padding: "16px",
          textAlign: "center",
        }}
      >
        <img
          src="/preview-diwanli.png"
          alt="Preview"
          style={{ width: "100%", borderRadius: "12px" }}
        />
      </div>
    </div>
  );
};

export default LivePreviewCard;

import { useState } from "react";
import "../Settings.css";
import CrossIcon from "@assets/images/cross.png";

export default function CompanyType() {
  const [input, setInput] = useState("");

  const [companyTypes, setCompanyTypes] = useState([
    "Private Limited Company",
    "Public Limited Company",
    "Partnership",
    "Sole Proprietorship",
    "Limited Liability Partnership (LLP)",
    "One Person Company (OPC)",
    "Non-Profit Organization",
    "Government Organization",
    "Startup",
    "Multinational Corporation",
  ]);

  const handleAdd = () => {
    if (!input.trim()) return;

    const newItem = input.trim();

    if (companyTypes.includes(newItem)) return;

    const updated = [...companyTypes, newItem].sort((a, b) =>
      a.localeCompare(b)
    );

    setCompanyTypes(updated);
    setInput("");
  };

  const handleDelete = (itemToDelete) => {
    const updated = companyTypes.filter((item) => item !== itemToDelete);
    setCompanyTypes(updated);
  };

  const sortedCompanyTypes = [...companyTypes].sort((a, b) =>
    a.localeCompare(b)
  );

  return (
    <div className="bc-grid">
      {/* LEFT */}
      <div className="bc-card bc-card-left">
        <h3 className="bc-title">Add a new Company Type</h3>

        <input
          type="text"
          placeholder="Enter your Company Type"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="bc-input"
        />

        <button className="bc-btn" onClick={handleAdd}>
          Save
        </button>
      </div>

      {/* RIGHT */}
      <div className="bc-card">
        <h3 className="bc-title">List of Company Type</h3>

        <div className="bc-chip-container">
          {sortedCompanyTypes.map((item) => (
            <div key={item} className="bc-chip">
              {item}
              <img
                src={CrossIcon}
                className="bc-delete"
                onClick={() => handleDelete(item)}
                alt="remove"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
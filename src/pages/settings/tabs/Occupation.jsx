import { useState } from "react";
import "../Settings.css";

export default function Occupation() {
  const [input, setInput] = useState("");

  const [occupations, setOccupations] = useState([
    "Public Sector Service",
    "Private Sector Service",
    "Business Owner",
    "Gov. Employee",
    "Student",
    "Housewife",
    "Farmer",
    "Retired",
    "Freelancer",
    "Unemployed",
  ]);

  const handleAdd = () => {
    if (!input.trim()) return;

    const newItem = input.trim();

    if (occupations.includes(newItem)) return;

    const updated = [...occupations, newItem].sort((a, b) =>
      a.localeCompare(b)
    );

    setOccupations(updated);
    setInput("");
  };

  const handleDelete = (itemToDelete) => {
    const updated = occupations.filter((item) => item !== itemToDelete);
    setOccupations(updated);
  };

  const sortedOccupations = [...occupations].sort((a, b) =>
    a.localeCompare(b)
  );

  return (
    <div className="bc-grid">
      {/* LEFT */}
      <div className="bc-card bc-card-left">
        <h3 className="bc-title">Add a new Occupation</h3>

        <input
          type="text"
          placeholder="Enter your Occupation"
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
        <h3 className="bc-title">List of Occupation</h3>

        <div className="bc-chip-container">
          {sortedOccupations.map((item) => (
            <div key={item} className="bc-chip">
              {item}
              <span
                className="bc-delete"
                onClick={() => handleDelete(item)}
              >
                ×
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
import { useState } from "react";
import "../Settings.css";

export default function BusinessCategory() {
  const [input, setInput] = useState("");

  const [categories, setCategories] = useState([
    "Agriculture",
    "Automobiles",
    "Aviation",
    "BFSI",
    "Ecommerce",
    "Education",
    "Energy",
    "FMCG",
    "Food & Beverages",
    "ITES & Communication",
    "Gems & Jewelleries",
    "HealthCare & Pharma",
    "Import & Export",
    "Iron & Steel",
    "IT",
    "Logistics & Transportation",
    "Manufacturing",
    "Media & Entertainment",
    "Services",
    "Metals & Mining",
    "Petroleum Industry",
    "Printing & Packaging",
    "Railways",
    "Real Estate",
    "Retail",
    "Sports",
    "Telecom",
    "Textiles",
    "Tourism & Hospitality",
    "Engineering & Technology",
  ]);

  const handleAdd = () => {
    if (!input.trim()) return;

    const newItem = input.trim();

    if (categories.includes(newItem)) return;

    const updated = [...categories, newItem].sort((a, b) =>
      a.localeCompare(b)
    );

    setCategories(updated);
    setInput("");
  };

  const handleDelete = (itemToDelete) => {
    const updated = categories.filter((item) => item !== itemToDelete);
    setCategories(updated);
  };

  const sortedCategories = [...categories].sort((a, b) =>
    a.localeCompare(b)
  );

  return (
    <div className="bc-grid">
      {/* LEFT */}
      <div className="bc-card bc-card-left">
        <h3 className="bc-title">Add a new Business Category</h3>

        <input
          type="text"
          placeholder="Enter your Business Category"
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
        <h3 className="bc-title">List of Business Category</h3>

        <div className="bc-chip-container">
          {sortedCategories.map((item) => (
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
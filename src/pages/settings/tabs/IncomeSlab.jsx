import { useState } from "react";
import "../Settings.css";
import SwapIcon from "../../../assets/images/swap.png";

export default function IncomeSlab() {
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");

  const [ranges, setRanges] = useState([]);

  // 🔢 format number to ₹ format
  const format = (num) =>
    "₹" + num.toLocaleString("en-IN");

  // 🧠 convert to label
const getLabel = (item) => {
  if (item.type === "upto") {
    return `Up to ${format(item.value)}`;
  }

  if (item.type === "above") {
    return `Above ${format(item.value)}`;
  }

  return `${format(item.start)} - ${format(item.end)}`;
};

  // ✅ ADD RANGE
const handleAdd = () => {
  const s = Number(start);
  const e = Number(end);

  // validations
  if (!s || !e) return;
  if (s >= e) return alert("Start must be less than End");
  if (s === e) return alert("Start and End cannot be same");
  if (e === 0) return alert("End cannot be 0");

  let newItem = null;

  // 🔥 RULE 1: Up to 4L
  if (e <= 400000) {
    newItem = { type: "upto", value: 400000 };
  }

  // 🔥 RULE 2: Above 24L
  else if (s > 2400000) {
    newItem = { type: "above", value: 2400000 };
  }

  // 🔥 RULE 3: Normal range
  else {
    newItem = { type: "range", start: s, end: e };
  }

  // 🔥 RULE 4: prevent duplicates
  const isDuplicate = ranges.some((item) => {
    if (item.type !== newItem.type) return false;

    if (item.type === "range") {
      return item.start === s && item.end === e;
    }

    return item.value === newItem.value;
  });

  if (isDuplicate) {
    alert("This slab already exists");
    return;
  }

  const updated = [...ranges, newItem].sort((a, b) => {
    const getStart = (item) => {
      if (item.type === "upto") return 0;
      if (item.type === "above") return item.value;
      return item.start;
    };
    return getStart(a) - getStart(b);
  });

  setRanges(updated);
  setStart("");
  setEnd("");
};

  // ❌ DELETE
  const handleDelete = (index) => {
    const updated = ranges.filter((_, i) => i !== index);
    setRanges(updated);
  };

  return (
    <div className="bc-grid">
      {/* LEFT */}
      <div className="bc-card bc-card-left">
        <h3 className="bc-title">Add Income Slab</h3>

        <div style={{ display: "flex", gap: "12px" }}>
          <input
            type="number"
            placeholder="Start Range"
            value={start}
            onChange={(e) => setStart(e.target.value)}
            className="bc-input"
          />
<img
    src={SwapIcon}
    alt="swap"
    className="bc-swap-icon"
    onClick={() => {
      setStart(end);
      setEnd(start);
    }}
  />
          <input
            type="number"
            placeholder="End Range"
            value={end}
            onChange={(e) => setEnd(e.target.value)}
            className="bc-input"
          />
        </div>

        <button className="bc-btn" onClick={handleAdd}>
          Save
        </button>
      </div>

      {/* RIGHT */}
      <div className="bc-card">
        <h3 className="bc-title">List of Income Slabs</h3>

        <div className="bc-chip-container">
          {ranges.map((item, index) => (
  <div key={index} className="bc-chip">
    {getLabel(item)}
    <span
      className="bc-delete"
      onClick={() => handleDelete(index)}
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
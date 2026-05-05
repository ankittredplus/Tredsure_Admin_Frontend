import { useState } from "react";
import "../Settings.css";
import SwapIcon from "@assets/images/swap.png";
import CrossIcon from "@assets/images/cross.png";

export default function IncomeSlab() {
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [error, setError] = useState("");
  const [ranges, setRanges] = useState([]);

  // 🔢 format number to ₹ format
  const format = (num) =>
    "₹" + Number(num).toLocaleString("en-IN");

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

  //  ADD RANGE
  const handleAdd = () => {
    const s = Number(start);
    const e = Number(end);
    setError("");
    // validations
    if (start === "" || end === "") return setError("Both fields are required");
    // ❌ no decimals (only integers)
    if (!Number.isInteger(s) || !Number.isInteger(e)) {
      return setError("Amount must be a whole number.");
    }
    if (s < 0 || e < 0) {
      return setError("Amount cannot be negative");
    }
    if (s >= e) return setError("Start must be less than End");
    if (e === 0) {
      return setError("End cannot be 0");
    }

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
      setError("This slab already exists");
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
    setError("");
  };
  const handleStartChange = (e) => {
    let value = e.target.value;

    // keep only digits
    value = value.replace(/\D/g, "");

    setStart(value);
    setError("");
  };

  const handleEndChange = (e) => {
    let value = e.target.value;

    value = value.replace(/\D/g, "");

    setEnd(value);
    setError("");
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
            type="text"
            placeholder="Start Range"
            value={start ? format(start) : ""}
            onChange={handleStartChange}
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
            type="text"
            placeholder="End Range"
            value={end ? format(end) : ""}
            onChange={handleEndChange}
            className="bc-input"
          />
        </div>
        {error && <p className="bc-error">{error}</p>}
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
import React, { useEffect, useRef, useState } from "react";
import "./RecipientDropdown.css";

const DATA = {
  Investor: [
    "Solanki Nimesh Rajradrabhai",
    "Bhanderi Himalay Ghanshyambhai",
    "Khatrani Nirmalaben Hasmukhbhai",
  ],
  Vendor: [
    "Pajawala Rudransh Piyushbhai",
    "Dubey Aman Sanjivkumar",
  ],
};

const RecipientDropdown = ({ value = "Select Recipient", onChange }) => {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState("Investor");
  const [selected, setSelected] = useState([]);

  const dropdownRef = useRef(null);

  /* 🔥 CLOSE ON OUTSIDE CLICK */
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleItem = (name) => {
    setSelected((prev) =>
      prev.includes(name)
        ? prev.filter((i) => i !== name)
        : [...prev, name]
    );

    onChange?.(name);
  };

  return (
    <div className="custom-dropdown" ref={dropdownRef}>
      {/* Trigger */}
      <div
        className="custom-dropdown-trigger"
        onClick={() => setOpen((prev) => !prev)}
      >
        {selected.length ? selected.join(", ") : value}
        <span>▾</span>
      </div>

      {/* Dropdown */}
      {open && (
        <div className="custom-dropdown-menu">
          {/* Search */}
          <div className="custom-dropdown-search">
            <input placeholder="Search here..." />
          </div>

          {/* Tabs */}
          <div className="custom-dropdown-tabs">
            {["Investor", "Vendor", "All"].map((t) => (
              <button
                key={t}
                className={tab === t ? "active" : ""}
                onClick={() => setTab(t)}
              >
                {t}
              </button>
            ))}
          </div>

          {/* List */}
          <div>
            {(DATA[tab] || []).map((name) => (
              <div
                key={name}
                className={`custom-dropdown-item ${
                  selected.includes(name) ? "active" : ""
                }`}
                onClick={() => toggleItem(name)}
              >
                <span>{name}</span>
                <span className="dot" />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default RecipientDropdown;

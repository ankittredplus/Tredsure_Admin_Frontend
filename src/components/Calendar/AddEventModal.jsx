import { useState } from "react";
import "./AddEventModal.css";

const colors = [
  "#22c55e",
  "#06b6d4",
  "#3b82f6",
  "#ec4899",
  "#f97316",
  "#eab308",
];

const AddEventModal = ({ setShowAddModal, setEvents }) => {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("2025-10-01");
  const [time, setTime] = useState("15:00");
  const [description, setDescription] = useState("");
  const [color, setColor] = useState("#22c55e");

  const handleSave = () => {
    if (!title) return;

    const newEvent = {
      id: Date.now(),
      title,
      date,
      time,
      description,
      color,
    };

    setEvents((prev) => [...prev, newEvent]);
    setShowAddModal(false);
  };

  return (
    <div
      className="modal-overlay"
      onClick={() => setShowAddModal(false)}
    >
      <div
        className="add-event-modal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Title */}
        <input
          className="event-title"
          placeholder="Add a Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* Date + Time */}
        <div className="date-time-row">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
        </div>

        {/* Description */}
        <textarea
          className="event-description"
          placeholder="Add description..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        {/* Color Picker */}
        <div className="color-picker">
          {colors.map((c) => (
            <div
              key={c}
              className={`color-dot ${
                color === c ? "active-color" : ""
              }`}
              style={{ background: c }}
              onClick={() => setColor(c)}
            />
          ))}
        </div>

        {/* Save */}
        <button className="save-event-btn" onClick={handleSave}>
          Save
        </button>
      </div>
    </div>
  );
};

export default AddEventModal;
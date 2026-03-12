import "./EventDetailPopup.css";

const EventDetailPopup = ({ event, setSelectedEvent }) => {

  const handleDelete = () => {
    // delete logic can be added later
    setSelectedEvent(null);
  };

  return (
    <div
      className="event-popup-overlay"
      onClick={() => setSelectedEvent(null)}
    >
      <div
        className="event-popup"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Title */}
        <h3 className="event-popup-title">
          {event.title}
        </h3>

        {/* Date + Time */}
        <p className="event-popup-time">
          {event.date} {event.time}
        </p>

        {/* Description */}
        <p className="event-popup-description">
          {event.description || "No description"}
        </p>

        {/* Buttons */}
        <div className="event-popup-actions">

          <button
            className="delete-btn"
            onClick={handleDelete}
          >
            Delete
          </button>

          <button
            className="cancel-btn"
            onClick={() => setSelectedEvent(null)}
          >
            Cancel
          </button>

        </div>
      </div>
    </div>
  );
};

export default EventDetailPopup;
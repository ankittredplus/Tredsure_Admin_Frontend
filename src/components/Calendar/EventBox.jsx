import "./EventBox.css";

const EventBox = ({ event, onClick }) => {
  return (
    <div
      className="event-box"
      style={{ background: event.color }}
      onClick={() => onClick(event)}
    >
      {event.title}
    </div>
  );
};

export default EventBox;
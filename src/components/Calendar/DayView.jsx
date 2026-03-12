import "./DayView.css";
import EventBox from "./EventBox";
import { getEventPosition } from "../../utils/calendarUtils";

const hours = [
  "01 AM","02 AM","03 AM","04 AM","05 AM","06 AM",
  "07 AM","08 AM","09 AM","10 AM","11 AM","12 PM",
  "01 PM","02 PM","03 PM","04 PM","05 PM","06 PM",
  "07 PM","08 PM","09 PM","10 PM","11 PM","12 AM"
];

const DayView = ({ events, onEventClick }) => {

  return (
    <div className="day-calendar">

      {/* Header */}
      <div className="day-header">
        <div className="time-header"></div>
        <div className="day-title">TODAY</div>
      </div>

      {/* Body */}
      <div className="day-body">

        {/* Time column */}
        <div className="day-time-column">
          {hours.map((hour) => (
            <div key={hour} className="day-time-cell">
              {hour}
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="day-timeline">

          {hours.map((hour, i) => (
            <div key={i} className="day-hour-cell"></div>
          ))}

          {/* Events */}
<div className="day-events-layer">
  {events.map((event) => {
    const top = getEventPosition(event.time);

    return (
      <div
        key={event.id}
        className="day-event"
        style={{ top }}
        onClick={() => onEventClick(event)}
      >
        {event.title}
      </div>
    );
  })}
</div>

        </div>

      </div>

    </div>
  );
};

export default DayView;
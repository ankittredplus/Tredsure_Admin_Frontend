import "./WeekView.css";
import EventBox from "./EventBox";
import { getEventPosition } from "../../utils/calendarUtils";

const hours = [
  "01 AM","02 AM","03 AM","04 AM","05 AM","06 AM",
  "07 AM","08 AM","09 AM","10 AM","11 AM","12 PM",
  "01 PM","02 PM","03 PM","04 PM","05 PM","06 PM",
  "07 PM","08 PM","09 PM","10 PM","11 PM","12 AM"
];

const days = ["SUN","MON","TUE","WED","THU","FRI","SAT"];

const WeekView = ({ events, onEventClick }) => {

  return (
    <div className="week-calendar">

      {/* Days Header */}
      <div className="week-header">
        <div className="time-column-header"></div>

        {days.map((day) => (
          <div key={day} className="day-header">
            {day}
          </div>
        ))}
      </div>

      {/* Body */}
      <div className="week-body">

        {/* Time Column */}
        <div className="time-column">
          {hours.map((hour) => (
            <div key={hour} className="time-cell">
              {hour}
            </div>
          ))}
        </div>

        {/* Days Grid */}
        {days.map((day, index) => {

          const dayEvents = events.filter(
            (event) =>
              new Date(event.date).getDay() === index
          );

          return (
            <div key={day} className="day-column">

              {hours.map((hour, i) => (
                <div key={i} className="hour-cell" />
              ))}

              {/* Events */}
<div className="events-layer">
  {dayEvents.map((event) => {
    const top = getEventPosition(event.time);

    return (
      <div
        key={event.id}
        className="week-event"
        style={{ top }}
        onClick={() => onEventClick(event)}
      >
        {event.title}
      </div>
    );
  })}
</div>

            </div>
          );
        })}

      </div>

    </div>
  );
};

export default WeekView;
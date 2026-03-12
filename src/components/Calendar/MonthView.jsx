import "./MonthView.css";
import EventBox from "./EventBox";
import { generateMonthDays } from "../../utils/calendarUtils";

const MonthView = ({ events, onEventClick, currentDate  }) => {

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const days = generateMonthDays(year, month);

  const weekDays = ["SUN","MON","TUE","WED","THU","FRI","SAT"];
  const today = new Date();
  
  return (
    <div className="month-calendar">

      {/* Week header */}
      <div className="week-header">
        {weekDays.map((day) => (
          <div key={day} className="week-day">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="month-grid">

        {days.map((day, index) => {

          const dayEvents = events.filter(
            (event) =>
              new Date(event.date).getDate() === day.date
          );

          return (
            <div
              key={index}
              className={`calendar-cell 
                ${!day.currentMonth ? "fade-day" : ""}
                ${
                  day.currentMonth &&
                  day.date === today.getDate() &&
                  month === today.getMonth() &&
                  year === today.getFullYear()
                    ? "today-cell"
                    : ""
                }
              `}
            >
              <div className="date-number">{day.date}</div>

              <div className="events-wrapper">
                {dayEvents.map((event) => (
                  <EventBox
                    key={event.id}
                    event={event}
                    onClick={onEventClick}
                  />
                ))}
              </div>

            </div>
          );
        })}

      </div>

    </div>
  );
};

export default MonthView;
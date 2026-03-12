import "./CalendarHeader.css";
import { useState } from "react";
import SearchBar from "./SearchBar";

const CalendarHeader = ({ view, setView, openAddModal, events, setFilteredEvents,  currentDate, setCurrentDate }) => {
const prev = () => {
  const newDate = new Date(currentDate);

  if (view === "month") newDate.setMonth(newDate.getMonth() - 1);
  if (view === "week") newDate.setDate(newDate.getDate() - 7);
  if (view === "day") newDate.setDate(newDate.getDate() - 1);

  setCurrentDate(newDate);
};

const next = () => {
  const newDate = new Date(currentDate);

  if (view === "month") newDate.setMonth(newDate.getMonth() + 1);
  if (view === "week") newDate.setDate(newDate.getDate() + 7);
  if (view === "day") newDate.setDate(newDate.getDate() + 1);

  setCurrentDate(newDate);
};

const formatDay = (date) => {
  return date.toLocaleDateString("en-US", {
    day: "numeric",
    month: "long"
  });
};

const formatWeekRange = (date) => {
  const start = new Date(date);
  start.setDate(date.getDate() - date.getDay());

  const end = new Date(start);
  end.setDate(start.getDate() + 6);

  const startStr = start.toLocaleDateString("en-US", {
    day: "2-digit",
    month: "short"
  });

  const endStr = end.toLocaleDateString("en-US", {
    day: "2-digit",
    month: "short"
  });

  return `${startStr} to ${endStr}`;
};

let headerLabel = "";

if (view === "month") {
  headerLabel = currentDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric"
  });
}

if (view === "week") {
  headerLabel = formatWeekRange(currentDate);
}

if (view === "day") {
  headerLabel = formatDay(currentDate);
}

  return (
    <div className="calendar-header">

      <div className="view-switch">
        <button
          className={view === "day" ? "active" : ""}
          onClick={() => setView("day")}
        >
          Day
        </button>

        <button
          className={view === "week" ? "active" : ""}
          onClick={() => setView("week")}
        >
          Week
        </button>

        <button
          className={view === "month" ? "active" : ""}
          onClick={() => setView("month")}
        >
          Month
        </button>
      </div>

<div className="month-navigation">
  <button onClick={prev}>{"<"}</button>
  <span>{headerLabel}</span>
  <button onClick={next}>{">"}</button>
</div>

      <div className="calendar-actions">

        <SearchBar
          events={events}
          setFilteredEvents={setFilteredEvents}
        />

        <button className="add-event-btn" onClick={openAddModal}>
          + Add Event
        </button>

      </div>

    </div>
  );
};

export default CalendarHeader;
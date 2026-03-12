import { useState, useEffect  } from "react";
import "./CalendarPage.css";

import CalendarHeader from "../../components/Calendar/CalendarHeader";
import MonthView from "../../components/Calendar/MonthView";
import WeekView from "../../components/Calendar/WeekView";
import DayView from "../../components/Calendar/DayView";
import AddEventModal from "../../components/Calendar/AddEventModal";
import EventDetailPopup from "../../components/Calendar/EventDetailPopup";

const CalendarPage = () => {
  const [view, setView] = useState("month");
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const [events, setEvents] = useState([
    {
      id: 1,
      title: "Deal Declared",
      date: "2025-10-06",
      time: "3:00 PM",
      description: "Deal finalized",
      color: "#B7F5C9",
    },
    {
      id: 2,
      title: "Subscriptions Renew",
      date: "2025-10-22",
      time: "11:00 AM",
      description: "Renew subscription",
      color: "#B7F5C9",
    },
  ]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  useEffect(() => {
  const filtered = events.filter((event) => {
    const eventDate = new Date(event.date);

    return (
      eventDate.getMonth() === currentDate.getMonth() &&
      eventDate.getFullYear() === currentDate.getFullYear()
    );
  });

  setFilteredEvents(filtered);
}, [events, currentDate]);

  return (
    <div className="calendar-container">

      <CalendarHeader
        view={view}
        setView={setView}
        openAddModal={() => setShowAddModal(true)}
        events={events}
        setFilteredEvents={setFilteredEvents}
        currentDate={currentDate}
        setCurrentDate={setCurrentDate}
      />

      {view === "month" && (
        <MonthView events={filteredEvents}  currentDate={currentDate} onEventClick={setSelectedEvent} />
      )}

      {view === "week" && (
        <WeekView events={filteredEvents} onEventClick={setSelectedEvent} />
      )}

      {view === "day" && (
        <DayView events={filteredEvents} onEventClick={setSelectedEvent} />
      )}

      {showAddModal && (
        <AddEventModal
          setShowAddModal={setShowAddModal}
          setEvents={setEvents}
        />
      )}

      {selectedEvent && (
        <EventDetailPopup
          event={selectedEvent}
          setSelectedEvent={setSelectedEvent}
        />
      )}

    </div>
  );
};

export default CalendarPage;
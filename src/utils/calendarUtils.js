export const generateMonthDays = (year, month) => {
  const firstDay = new Date(year, month, 1).getDay();
  const lastDate = new Date(year, month + 1, 0).getDate();
  const prevLastDate = new Date(year, month, 0).getDate();

  const days = [];

  // previous month days
  for (let i = firstDay; i > 0; i--) {
    days.push({
      date: prevLastDate - i + 1,
      currentMonth: false,
    });
  }

  // current month
  for (let i = 1; i <= lastDate; i++) {
    days.push({
      date: i,
      currentMonth: true,
    });
  }

  // next month
  while (days.length % 7 !== 0) {
    days.push({
      date: days.length,
      currentMonth: false,
    });
  }

  return days;
};

export const getEventPosition = (time) => {
  if (!time) return 0;

  const [hourMinute, period] = time.split(" ");
  let [hour, minute] = hourMinute.split(":").map(Number);

  if (period === "PM" && hour !== 12) hour += 12;
  if (period === "AM" && hour === 12) hour = 0;

  const totalMinutes = hour * 60 + minute;

  const pixelsPerHour = 60; // must match hour cell height
  const position = (totalMinutes / 60) * pixelsPerHour;

  return position;
};
import { useState, useEffect, useRef } from "react";
import "./BroadcastSchedule.css";

const historyData = [
  {
    id: "01",
    title: "Diwali Greetings",
    role: "Investor",
    salutation: "Dear Sir/Ma'am",
    recipient: "All Investors",
    category: "Festival",
    type: "Text Message",
    createdBy: "Created by Super Admin",
    date: "29/10/2025 05:55:45 PM",
    message:
      "This Diwali, may your trust and investments continue to grow. Wishing you endless prosperity, new opportunities, and the light of success in every venture. Happy Diwali!",
  },
  {
    id: "02",
    title: "Diwali Greetings",
    role: "Investor",
    salutation: "Dear Sir/Ma'am",
    recipient: "Solanki Nimesh Rajrndrabhai",
    category: "Festival",
    type: "Text Message",
    createdBy: "Created by Super Admin",
    date: "29/10/2025 06:10:22 PM",
    message:
      "This Diwali, may your trust and investments continue to grow. Wishing you endless prosperity...",
  },
  {
    id: "03",
    title: "Diwali Greetings",
    role: "Investor",
    salutation: "Dear Sir/Ma'am",
    recipient: "Solanki Nimesh Rajrndrabhai",
    category: "Festival",
    type: "Text Message",
    createdBy: "Created by Super Admin",
    date: "29/10/2025 06:25:40 PM",
    message:
      "This Diwali, may your trust and investments continue to grow. Wishing you endless prosperity...",
  },
  {
    id: "04",
    title: "Diwali Greetings",
    role: "Investor",
    salutation: "Dear Sir/Ma'am",
    recipient: "Solanki Nimesh Rajrndrabhai",
    category: "Festival",
    type: "Text Message",
    createdBy: "Created by Super Admin",
    date: "29/10/2025 06:45:18 PM",
    message:
      "This Diwali, may your trust and investments continue to grow. Wishing you endless prosperity...",
  },
];

const BroadcastSchedule = () => {
  const [openMenu, setOpenMenu] = useState(null);
  const menuRef = useRef(null);
  const toggleMenu = (id) => {
    setOpenMenu(openMenu === id ? null : id);
  };
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpenMenu(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="schedule-page">
      <div className="schedule-container">
        {historyData.map((item) => (
          <div className="schedule-card" key={item.id} ref={menuRef}>

            <div className="card-number">{item.id}.</div>

            <div className="card-content">
              <h3 className="card-title">{item.title}</h3>

              <p className="card-role">{item.role}</p>

              <p className="card-date">{item.date}</p>

              <p className="card-recipient">
                <strong>Select Recipient :-</strong> {item.recipient}
              </p>

              <p className="card-message">
                {item.message.substring(0, 100)}...
              </p>
            </div>

            {/* 3 DOT MENU */}
            <div className="card-menu" onClick={() => toggleMenu(item.id)}>
              ⋮
            </div>

            {/* DROPDOWN */}
            {openMenu === item.id && (
              <div className="menu-dropdown">
                <div className="menu-item">Remove</div>
                <div className="menu-item">Edit</div>
              </div>
            )}

          </div>
        ))}
      </div>
    </div>
  );
};

export default BroadcastSchedule;
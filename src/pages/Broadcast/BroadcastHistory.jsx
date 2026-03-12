import { useState, useEffect } from "react";
import "./BroadcastCenter.css";

const BroadcastHistory = () => {
  const [activeCard, setActiveCard] = useState(null);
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
      "This Diwali, may your trust and investments continue to grow. Wishing you endless prosperity, new opportunities, and the light of success in every venture. Happy Diwali!",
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
      "This Diwali, may your trust and investments continue to grow. Wishing you endless prosperity, new opportunities, and the light of success in every venture. Happy Diwali!",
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
      "This Diwali, may your trust and investments continue to grow. Wishing you endless prosperity, new opportunities, and the light of success in every venture. Happy Diwali!",
  },
];
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setActiveCard(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <div className="broadcast-history-wrapper">
      <div className="broadcast-history-box">
        <div className="history-grid">
          {historyData.map((item) => (
            <div
              className="history-card"
              key={item.id}
              onClick={() => setActiveCard(item)}
            >
              <h3>
                <span>{item.id}.</span> {item.title}
              </h3>

              <p className="role">{item.role}</p>

              <p>
                <strong>Select Recipient :- </strong>
                {item.recipient}
              </p>

              <p className="message">{item.message}</p>
            </div>
          ))}
        </div>
{activeCard && (
  <div
    className="history-popup"
    onClick={() => setActiveCard(null)}
  >
    <div
      className="popup-card"
      onClick={(e) => e.stopPropagation()}
    >
      <h2 className="popup-title">{activeCard.title}</h2>

      <p className="popup-created">{activeCard.createdBy}</p>
      <p className="popup-date">{activeCard.date}</p>

      <div className="popup-grid">

        <div className="popup-field">
          <label>Audience Type</label>
          <div className="popup-pill">{activeCard.role}</div>
        </div>

        <div className="popup-field">
          <label>Salutation Format</label>
          <div className="popup-pill">{activeCard.salutation}</div>
        </div>

        <div className="popup-field">
          <label>Recipient</label>
          <div className="popup-pill">{activeCard.recipient}</div>
        </div>

        <div className="popup-field">
          <label>Category</label>
          <div className="popup-pill">{activeCard.category}</div>
        </div>

        <div className="popup-field">
          <label>Communication Type</label>
          <div className="popup-pill">{activeCard.type}</div>
        </div>

      </div>

      <div className="popup-message-box">
        <label>Message</label>
        <div className="popup-message">
          {activeCard.message}
        </div>
      </div>

    </div>
  </div>
)}
      </div>
    </div>
  );
};

export default BroadcastHistory;
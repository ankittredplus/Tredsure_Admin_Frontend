import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./BroadcastCenter.css";
import CustomDropdown from "../../components/common/CustomDropdown/CustomDropdown";
import RecipientDropdown from "../../components/common/RecipientDropdown/RecipientDropdown";
import ScheduleIcon from "../../assets/images/Schedule.png";
import SearchBarIcon from "../../assets/images/Searchbar.png";
import Calender from "../../assets/images/dash_calander.png";
import Clock from "../../assets/images/clock.png";  
import AddressIcon from "../../assets/images/address.png";  

const BroadcastCenter = () => {
  const [category, setCategory] = useState("Festival");
  const [salutation, setSalutation] = useState("Dear Sir/Ma'am");
  const [recipient, setRecipient] = useState("All Vendors");
  const [showSchedule, setShowSchedule] = useState(false);
  const [scheduleDate, setScheduleDate] = useState("");
  const [scheduleTime, setScheduleTime] = useState("");
  const formatDate = (date) => {
    if (!date) return "30-10-2025";
    const d = new Date(date);
    return d.toLocaleDateString("en-GB").replace(/\//g, "-");
  };
  const scheduleRef = useRef(null);
  const navigate = useNavigate();
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (scheduleRef.current && !scheduleRef.current.contains(event.target)) {
        setShowSchedule(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="broadcast-page">

      {/* LEFT FORM */}
      <div className="broadcast-form-card">
        <h2 className="broadcast-title">Broadcast Center</h2>
        <p className="broadcast-subtitle">
          Send updates, greetings, or alerts to Investors & Vendors instantly.
        </p>

        <div className="broadcast-grid">

          <div className="form-group">
            <label>Add a Title</label>
            <input type="text" placeholder="Diwali Greetings" />
          </div>

          <div className="form-group">
            <label>Choose a Category</label>
            <CustomDropdown
              value={category}
              options={[
                "Festival",
                "Business Update",
                "System Notification",
                "Payout Alert",
              ]}
              addLabel="Add Category"
              onChange={setCategory}
            />
          </div>

          <div className="form-group">
            <label>Select Recipient</label>
            <RecipientDropdown
              value="Select Recipient"
              onChange={setRecipient}
            />
          </div>


          <div className="form-group">
            <label>Salutation Format</label>
            <CustomDropdown
              value={salutation}
              options={[
                "Dear Sir/Ma'am",
                "Mr.",
                "Ms.",
                "Respected",
                "Hello",
                "Hi",
              ]}
              addLabel="Add Your Tone"
              onChange={setSalutation}
            />
          </div>

<div className="form-group full input-with-icon">
  <label>Message Content</label>

  <img src={AddressIcon} className="textarea-icon" />

  <textarea rows="5" placeholder="Type your message..." />
</div>

        </div>

        <div className="broadcast-actions">
          <button className="btn-primary">Send Now</button>
          <button
            className="btn-secondary"
            onClick={() => setShowSchedule(true)}
          >
            Schedule
          </button>
        </div>
      </div>
      {/* RIGHT PREVIEW */}
  <div className="preview-section">
  {/* ACTION BUTTONS */}
  <div className="preview-actions">
    <button className="icon-btn" onClick={() => navigate("/broadcast-add-category")} >
      <img src={SearchBarIcon} alt="Search" />
    </button>
    <button className="icon-btn"  onClick={() => navigate("/broadcast-schedule")}
    >
      <img src={ScheduleIcon} alt="Schedule" />
    </button>

    <button className="history-btn" onClick={() => navigate("/broadcast-history")}>
      History
    </button>

  </div>

  {/* PREVIEW CARD */}
  <div className="broadcast-preview-card">
    <h3 className="preview-title">Live Preview Card</h3>

    <div className="preview-box">
      <h1>
        Happy <span>Diwali!</span>
      </h1>
      <p>
        This Diwali, may your trust and investments continue to grow.
        Wishing you prosperity and success.
      </p>
      <small>www.tredsure.com</small>
    </div>
  </div>

</div>
{showSchedule && (
  <div className="schedule-modal-overlay">
    <div className="schedule-modal" ref={scheduleRef}>

      <h2 className="schedule-title">
        When would you like to schedule your message?
      </h2>

<div className="schedule-picker">

<div className="schedule-item">
  <img
    src={Calender}
    className="schedule-icon"
    onClick={() => document.getElementById("datePicker").showPicker()}
  />

  <input
    id="datePicker"
    type="date"
    value={scheduleDate}
    onChange={(e) => setScheduleDate(e.target.value)}
    className="schedule-input"
  />
</div>

  <div className="schedule-divider"></div>

  <label className="schedule-item">
    <img src={Clock} className="schedule-icon" />
    <input
      type="time"
      value={scheduleTime}
      onChange={(e) => setScheduleTime(e.target.value)}
      className="schedule-input"
    />
  </label>

</div>

      <div className="schedule-actions">
        <button className="schedule-confirm">Schedule</button>

        <button
          className="schedule-cancel"
          onClick={() => setShowSchedule(false)}
        >
          Cancel
        </button>
      </div>

    </div>
  </div>
)}
    </div>
  );
};

export default BroadcastCenter;

import { useEffect, useRef, useState } from "react";
import Quill from "quill";
import "quill/dist/quill.snow.css";
import "./BroadcastForm.css";
import { MdOutlineTitle, MdOutlineCategory, MdOutlinePeopleAlt, MdOutlineWavingHand } from "react-icons/md";

const BroadcastForm = () => {
  const [message, setMessage] = useState("");
  const editorRef = useRef(null);
 useEffect(() => {
  if (!editorRef.current) return;
  
  // Prevent double-init (React StrictMode runs effects twice)
  if (editorRef.current.__quill) return;

  const quill = new Quill(editorRef.current, {
    theme: "snow",
    placeholder: "Type your message...",
    modules: {
      toolbar: "#editor-toolbar"
    }
  });

  // Mark the element so we don't init twice
  editorRef.current.__quill = quill;

  quill.on("text-change", () => {
    setMessage(quill.root.innerHTML);
  });

}, []); 

  return (
    <div className="broadcast-card">

      <div className="form-row">

        <div className="form-group">
          <label>Add a Title</label>
          <div className="input-field">
            <MdOutlineTitle size={18} color="#9ca3af" style={{ marginRight: "10px", flexShrink: 0 }} />
            <input type="text" placeholder="Diwali Greetings" />
          </div>
        </div>

        <div className="form-group">
          <label>Choose a Category</label>
          <div className="input-field">
            <MdOutlineCategory size={18} color="#9ca3af" style={{ marginRight: "10px", flexShrink: 0 }} />
            <select>
              <option>Festival</option>
              <option>Announcement</option>
              <option>Alert</option>
            </select>
          </div>
        </div>

      </div>

      <div className="form-row">

        <div className="form-group">
          <label>Select Recipient</label>
          <div className="input-field">
            <MdOutlinePeopleAlt size={18} color="#9ca3af" style={{ marginRight: "10px", flexShrink: 0 }} />
            <select>
              <option>Select Recipient</option>
              <option>All Vendors</option>
              <option>All Investors</option>
              <option>Specific User</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>Salutation Format</label>
          <div className="input-field">
            <MdOutlineWavingHand size={18} color="#9ca3af" style={{ marginRight: "10px", flexShrink: 0 }} />
            <select>
              <option>Dear Sir/Ma'am</option>
              <option>Hello</option>
              <option>Greetings</option>
            </select>
          </div>
        </div>

      </div>

<div className="form-group">
  <label>Message Content</label>

  {/* Toolbar */}
{/* Toolbar */}
  <div id="editor-toolbar" className="ql-toolbar ql-snow">
    <span className="ql-formats">
      <select className="ql-size"></select>
    </span>
    <span className="ql-formats">
      <button type="button" className="ql-bold"></button>
      <button type="button" className="ql-italic"></button>
      <button type="button" className="ql-underline"></button>
    </span>
    <span className="ql-formats">
      <select className="ql-color"></select>
    </span>
    <span className="ql-formats">
      <select className="ql-align"></select>
    </span>
    <span className="ql-formats">
      <button type="button" className="ql-clean"></button>
    </span>
  </div>

  {/* Editor */}
  <div className="editor-container">
    <div ref={editorRef}></div>
  </div>
</div>

      <div className="broadcast-actions">
        <button className="btn-primary">Send Now</button>
        <button className="btn-secondary">Schedule</button>
      </div>

    </div>
  );
};

export default BroadcastForm;
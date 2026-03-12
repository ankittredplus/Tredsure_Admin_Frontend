import { useState, useRef, useEffect } from "react";
import "./BroadcastAddCategory.css";

const categories = [
  "Diwali Greetings",
  "Makar Sankranti",
  "Business Update",
  "System Notification"
];

const BroadcastAddCategory = () => {
  const [showModal, setShowModal] = useState(false);
  const modalRef = useRef(null);
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        setShowModal(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="add-category-page">

      <div className="add-category-header">
        <button
          className="add-category-btn"
          onClick={() => setShowModal(true)}
        >
          Add New Category
        </button>
      </div>

      <div className="category-list">
        {categories.map((cat, index) => (
          <div className="category-chip" key={index}>
            {cat}
          </div>
        ))}
      </div>
      {showModal && (
  <div className="category-modal-overlay">
    <div className="category-modal" ref={modalRef}>

      <h2>Add Category</h2>

      <input
        type="text"
        placeholder="Add New Category"
        className="category-input"
      />

      <div className="upload-box">
        <p>File Format Drop PDF, JPEG/PNG</p>

        <button className="upload-btn">
          Upload/Drop File
        </button>

        <p className="upload-size">
          Maximum Size 20 MB
        </p>
      </div>

      <div className="modal-actions">
        <button
          className="cancel-btn"
          onClick={() => setShowModal(false)}
        >
          Cancel
        </button>

        <button className="save-btn">
          Save
        </button>
      </div>

    </div>
  </div>
)}
    </div>
  );
};

export default BroadcastAddCategory;
import { useState, useRef, useEffect } from "react";
import ThreeDot2Icon from "../../../assets/images/threedot2.png";

export default function SettingsCard({
  id,
  title,
  content,
  actions,
  onDelete,
  onEdit,
}) {
  const [openMenu, setOpenMenu] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const ref = useRef();

  // handle dropdown actions
const handleAction = (type) => {
if (type === "delete") {
  onDelete(id);
}

if (type === "edit") {
  onEdit({
    id,
    title,
    content,
  });
}
    setOpenMenu(false);
  };

  // close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpenMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="faq-card" ref={ref}>
      {/* Header */}
      <div className="faq-header">
        
        {/* QUESTION CLICK → toggle answer */}
        <h4 onClick={() => setShowAnswer((prev) => !prev)}>
          {title}
        </h4>
        
        {/* DOT CLICK → ONLY menu */}
        <div
          className="dots2"
          onClick={(e) => {
            e.stopPropagation(); // important
            setOpenMenu((prev) => !prev);
          }}
        >
          <img src={ThreeDot2Icon} alt="menu" />
        </div>

        {/* Dropdown */}
        {openMenu && (
          <div className="faq-dropdown">
            {actions.map((item, index) => (
              <button
                key={index}
                onClick={() => handleAction(item.action)}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Answer */}
      {showAnswer && <p className="faq-answer">{content}</p>}
    </div>
  );
}
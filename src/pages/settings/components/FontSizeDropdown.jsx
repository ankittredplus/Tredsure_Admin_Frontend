import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./SettingsRichText.css";

const fontSizes = [
  "10px", "12px", "14px", "16px", "18px",
  "20px", "24px", "28px", "32px",
  "36px", "40px", "48px", "64px"
];

export default function FontSizeDropdown({ editor }) {
  const buttonRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("14px");

  const handleSelect = (size) => {
    setSelected(size);
    setOpen(false);

    editor
      .chain()
      .focus()
      .setFontSize(size)
      .run();
  };
const [position, setPosition] = useState({ top: 0, left: 0 });

const toggleDropdown = () => {
  if (!open && buttonRef.current) {
    const rect = buttonRef.current.getBoundingClientRect();

    setPosition({
      top: rect.bottom + 6,  // 👇 below button
      left: rect.left,       // 👈 align left
    });
  }

  setOpen(!open);
};
  return (
    <div className="font-dropdown">
      <div
      ref={buttonRef}
        className="font-selected"
onClick={toggleDropdown}      
>
        {parseInt(selected)} <span className="dropdown-arrow">⌄</span>
      </div>

      {open &&
  createPortal(
    <div className="font-menu portal-menu" style={{
        top: position.top,
        left: position.left,
      }}>
      {fontSizes.map((size) => (
        <div
          key={size}
          className="font-option"
          onClick={() => handleSelect(size)}
        >
          {parseInt(size)}
        </div>
      ))}
    </div>,
    document.body
  )}
    </div>
  );
}
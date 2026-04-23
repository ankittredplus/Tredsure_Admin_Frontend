import { useState, useRef, useEffect } from "react";
import { FiChevronDown } from "react-icons/fi";

const FilterDropdown = ({ options, value, onChange, icon }) => {
    const [open, setOpen] = useState(false);
    const ref = useRef();

    useEffect(() => {
        const close = (e) => {
            if (ref.current && !ref.current.contains(e.target)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", close);
        return () => document.removeEventListener("mousedown", close);
    }, []);

    return (
        <div className="relative" ref={ref}>
            {/* Button */}
            <button
              onClick={() => setOpen(!open)}
              className="date-tag flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2">
                {icon && <img src={icon} alt="icon" className="w-4 h-4" />}
                <span className="text-white">{value}</span>
              </div>

              <FiChevronDown
                className={` text-white transition-transform ${open ? "rotate-180" : ""}`}
              />
            </button>

            {/* Popup */}
            {open && (
                <div className="absolute right-0 mt-3 w-56 dropdown-box z-50">
                    {options.map((opt, idx) => (
                        <div
                            key={idx}
                            className="flex items-center justify-between px-3 py-3 cursor-pointer hover:bg-white/5 rounded-xl transition"
                            onClick={() => {
                                onChange(opt);
                                setOpen(false);
                            }}
                        >
                            <span className="text-white font-size-16">{opt}</span>

                            <div
                                className={`radio-indicator ${value === opt ? "active" : ""
                                    }`}
                            />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default FilterDropdown;

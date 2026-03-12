import { useState, useRef, useEffect } from "react";

const FilterDropdown = ({ options, value, onChange }) => {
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
                className="date-tag"
            >
                {value} 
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
                            <span className="font-size-16">{opt}</span>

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

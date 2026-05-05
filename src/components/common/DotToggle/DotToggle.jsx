const DotToggle = ({ active, onClick }) => (
    <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        onClick={onClick}
        style={{ cursor: "pointer" }}
    >
        {/* Outer Ring */}
        <circle
            cx="10"
            cy="10"
            r="9"
            stroke="#1dd75b"
            strokeWidth="2"
            fill="transparent"
        />
        {/* Inner filled circle — only visible when active */}
        <circle
            cx="10"
            cy="10"
            r="5.5"
            fill={active ? "#1dd75b" : "transparent"}
        />
    </svg>
);

export default DotToggle;
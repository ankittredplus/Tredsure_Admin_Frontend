const StatusBadge = ({ status }) => {
    let classes =
        "px-3 py-1 rounded-md text-xs border inline-block";

    switch (status) {
        case "Completed":
            classes += " bg-green-500/20 text-green-400 border-green-500/30";
            break;
        case "Pending":
            classes += " bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
            break;
        case "Failed":
            classes += " bg-red-500/20 text-red-400 border-red-500/30";
            break;
        default:
            classes += " bg-gray-500/20 text-gray-300 border-gray-500/30";
    }

    return <span className={classes}>{status}</span>;
};

export default StatusBadge;

const notifications = [
    {
        tag: "Vendor",
        tagColor: "bg-green-600",
        message: "Dangote Cement Deal has gone LIVE! Review details and invest before it closes.",
        date: "30/10/2025",
        time: "4:23 pm",
        button: "View Vendor",
    },
    {
        tag: "Investor",
        tagColor: "bg-blue-600",
        message: "Dangote Cement Deal has gone LIVE! Review details and invest before it closes.",
        date: "30/10/2025",
        time: "4:23 pm",
        button: "View Investor",
    },
    {
        tag: "Deal",
        tagColor: "bg-yellow-500",
        message: "Dangote Cement Deal has gone LIVE! Review details and invest before it closes.",
        date: "30/10/2025",
        time: "4:23 pm",
        button: "View Deal",
    },
    {
        tag: "Payout",
        tagColor: "bg-purple-600",
        message: "Dangote Cement Deal has gone LIVE! Review details and invest before it closes.",
        date: "30/10/2025",
        time: "4:23 pm",
        button: "View Payout",
    },
    {
        tag: "Admin Wallet",
        tagColor: "bg-orange-600",
        message: "Dangote Cement Deal has gone LIVE! Review details and invest before it closes.",
        date: "30/10/2025",
        time: "4:23 pm",
        button: "View Admin Wallet",
    },
    {
        tag: "Transaction",
        tagColor: "bg-teal-600",
        message: "Dangote Cement Deal has gone LIVE! Review details and invest before it closes.",
        date: "30/10/2025",
        time: "4:23 pm",
        button: "View Transaction",
    },
    {
        tag: "Subscriptions",
        tagColor: "bg-pink-600",
        message: "Dangote Cement Deal has gone LIVE! Review details and invest before it closes.",
        date: "30/10/2025",
        time: "4:23 pm",
        button: "View Subscriptions",
    },
    {
        tag: "Reports",
        tagColor: "bg-sky-600",
        message: "Dangote Cement Deal has gone LIVE! Review details and invest before it closes.",
        date: "30/10/2025",
        time: "4:23 pm",
        button: "View Reports",
    },
];

const Notification = () => {
    return (
        <div className="space-y-4">
            {notifications.map((item, index) => (
                <div
                    key={index}
                    className="notification"
                >
                    <div>
                        <span
                            className={` px-3 py-1 rounded-full font-size-16 ${item.tagColor}`}
                        >
                            {item.tag}
                        </span>

                        <p className="font-size-16 mt-3 max-w-2xl">
                            {item.message}
                        </p>

                    </div>
                    <div className="space-y-4">
                        <p className="text-gray-400 font-size-16 mt-2">
                            {item.date} &nbsp; {item.time}
                        </p>
                        <button className="text-sm border border-gray-600 px-4 py-2 rounded-lg text-gray-300 hover:bg-[#FFFFFF22] transition cursor-pointer">
                            {item.button}
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Notification;

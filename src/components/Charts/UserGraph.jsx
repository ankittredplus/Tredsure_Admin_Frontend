import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

const data = [
    { month: "March", value: 20 },
    { month: "April", value: 95 },
    { month: "May", value: 130 },
    //   { month: "June", value: 130 },
    //   { month: "July", value: 130 },
    //   { month: "Aug", value: 130 },
    //   { month: "Sep", value: 130 },
    //   { month: "Oct", value: 130 },
];

const UserGraph = () => {
    return (
        <div className="h-[260px] mt-4 user-graph">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                    <XAxis dataKey="month" stroke="#fff" />
                    <YAxis stroke="#fff" />
                    <Tooltip contentStyle={{
                        background: "transparent",
                        backdropFilter: "blur(16px)",
                        border: "0.5px solid",
                        borderRadius: "10px",
                        outline: "none",
                        color: "#fff",
                    }} />
                    <Bar dataKey="value" fill="#27AE60" stroke="#fff" color="#fff" radius={[10, 10, 0, 0]} />
                    
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default UserGraph;

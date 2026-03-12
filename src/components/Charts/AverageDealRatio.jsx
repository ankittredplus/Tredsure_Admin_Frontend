import { PieChart, Pie, Cell } from "recharts";
import Ankit from "../../assets/images/ankit.png";

const AverageDealRatio = ({ value }) => {
    const percent = value; // e.g., 45.7%
    const data = [
        { name: "completed", value: percent },
        { name: "remaining", value: 100 - percent },
    ];

    const COLORS = ["#27AE60", "#1A1F2E"]; // green + dark background

    const listItems = [
        { name: "Dangote Cement", img: Ankit },
        { name: "Dangote Cement", img: Ankit },
        { name: "Dangote Cement", img: Ankit },
    ];

    return (
        <div className="w-full flex flex-col items-center justify-center pie-chart">
            <PieChart width={240} height={160}>
                <Pie
                    data={data}
                    cx="50%"
                    cy="100%"
                    startAngle={180}
                    endAngle={0}
                    innerRadius={80}
                    outerRadius={120}
                    paddingAngle={0}
                    dataKey="value"
                >
                    {data.map((_, i) => (
                        <Cell key={i} fill={COLORS[i]} />
                    ))}
                </Pie>
            </PieChart>

            <div className="text-center -mt-10">
                <h2 className="text-3xl font-bold text-white mb-2">{percent}%</h2>
                <p className="text-green-400 text-sm">↑ 6.3% from last month</p>
            </div>

            <h3 className="mt-2">Top Performance Deal</h3>

            <div className="mt-4 space-y-3 w-full">
                {listItems.map((item, i) => (
                    <div
                        key={i}
                        className="flex items-center justify-between bg-[#141720] p-3 rounded-xl"
                    >
                        <div className="flex items-center gap-3">
                            <img
                                src={item.img}
                                alt={item.name}
                                className="w-10 h-10 rounded-xl object-cover bg-white"
                            />
                            <span className="font-size-18 text-white">{item.name}</span>
                        </div>

                        <span className="text-green-400 font-size-16">↑ 20%</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AverageDealRatio;

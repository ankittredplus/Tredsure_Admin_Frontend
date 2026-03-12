import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
// import { Calendar } from "lucide-react";
import FilterDropdown from "../../components/FilterDropdown"; 
import Calendar from "../../assets/images/dash_calander.png"; 
const data = [
  { month: "April", value: 28 },
  { month: "May", value: 64 },
  { month: "June", value: 45 },
  { month: "July", value: 44 },
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#1C2230] px-3 py-2 rounded-xl text-white text-sm shadow-lg border border-white/10">
        <p className="font-semibold">{payload[0].value}</p>
      </div>
    );
  }
  return null;
};

const InvestorAcquisition = () => {
  const [growthRange, setGrowthRange] = React.useState("April-July");
  const growthOptions = [
    "April-July",
    "Aug-Nov",
    "Dec-March"
  ];

  return (
    <div className="flex flex-col h-full">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-white text-lg font-semibold">
          Investor Acquisition
        </h3>
        <FilterDropdown
          icon={Calendar}
          options={growthOptions}
          value={growthRange}
          onChange={setGrowthRange}
        />
      </div>

      {/* Chart */}
      <div className="flex-1 min-h-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            barCategoryGap="30%"
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#1F2937"
            />

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#9CA3AF", fontSize: 13 }}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#9CA3AF", fontSize: 13 }}
            />

            <Tooltip content={<CustomTooltip />} cursor={false} />

            <Bar
              dataKey="value"
              fill="#27AE60"
              radius={[14, 14, 0, 0]}
              barSize={42}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default InvestorAcquisition;
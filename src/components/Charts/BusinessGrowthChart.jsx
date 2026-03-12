import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const BusinessGrowthChart = ({ data }) => {
  return (
    <div className="h-[270px]">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid stroke="#1e293b" vertical={false} />
          <XAxis dataKey="month" stroke="#fff" />
          <YAxis stroke="#fff" />
          <Tooltip
            contentStyle={{
              background: "transparent",
              backdropFilter: "blur(16px)",
              border: "0.5px solid",
              borderRadius: "10px",
            }}
          />
          <Line type="monotone" dataKey="investor" stroke="#3B82F6" strokeWidth={3} />
          <Line type="monotone" dataKey="investment" stroke="#22C55E" strokeWidth={3} />
          <Line type="monotone" dataKey="revenue" stroke="#A855F7" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BusinessGrowthChart;

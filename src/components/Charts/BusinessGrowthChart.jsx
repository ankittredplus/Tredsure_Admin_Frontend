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
    <LineChart
      data={data}
      margin={{ top: 10, right: 20, left: 10, bottom: 10 }}
    >
      <CartesianGrid stroke="#1e293b" vertical={false} />

      {/* X Axis */}
      <XAxis
        dataKey="month"
        stroke="#fff"
        padding={{ left: 20, right: 20 }}
      />

      {/* Investment Y Axis (Left) */}
      <YAxis
        yAxisId="left"
        stroke="#fff"
        label={{
          value: "Investment (Cr)",
          angle: -90,
          position: "insideLeft",
          fill: "#fff",
        }}
      />

      {/* Revenue Y Axis (Right) */}
      <YAxis
        yAxisId="right"
        orientation="right"
        stroke="#fff"
        label={{
          value: "Revenue (K)",
          angle: 90,
          position: "insideRight",
          fill: "#fff",
        }}
      />

      <Tooltip
        contentStyle={{
          background: "transparent",
          backdropFilter: "blur(16px)",
          border: "0.5px solid",
          borderRadius: "10px",
        }}
      />

      {/* Investment Line */}
      <Line
        yAxisId="left"
        type="monotone"
        dataKey="investment"
        stroke="#22C55E"
        strokeWidth={3}
      />

      {/* Revenue Line */}
      <Line
        yAxisId="right"
        type="monotone"
        dataKey="revenue"
        stroke="#A855F7"
        strokeWidth={3}
      />
    </LineChart>
  </ResponsiveContainer>
</div>
  );
};

export default BusinessGrowthChart;

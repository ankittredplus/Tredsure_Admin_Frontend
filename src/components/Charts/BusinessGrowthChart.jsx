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
    <div className=" w-full h-[270px]">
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
        domain={[0, 100]}
        ticks={[10,20,30,40,50,60,70,80,90,100]}
        label={{
          value: "Investment ( in L )",
          angle: -90,
          position: "insideLeft",
          fill: "#fff",
          dy: 20,
        }}
      />

      {/* Revenue Y Axis (Right) */}
      <YAxis
        yAxisId="right"
        orientation="right"
        stroke="#fff"
        domain={[0, 50]}
        ticks={[5,10,15,20,25,30,35,40,45,50]}
        label={{
          value: "Revenue ( in L )",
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

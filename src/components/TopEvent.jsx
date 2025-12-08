import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Page View", value: 5600 },
  { name: "Click", value: 3500 },
  { name: "Sign Up", value: 2400 },
  { name: "Purchase", value: 1500 },
  { name: "Share", value: 900 },
];

const TopEvents = () => {
  return (
    <div className="bg-white rounded-2xl shadow p-5 md:p-7 w-full mt-8 ">
      <h2 className="text-xl md:text-2xl font-semibold mb-6">Top Events</h2>

      <div className="w-full h-64 md:h-80">
        <ResponsiveContainer width="100%" height="120%">
          <BarChart layout="vertical" data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" />
            <YAxis type="category" dataKey="name" width={80} />
            <Tooltip />
            <Bar dataKey="value" fill="#F59E0B" radius={[0, 10, 10, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TopEvents;

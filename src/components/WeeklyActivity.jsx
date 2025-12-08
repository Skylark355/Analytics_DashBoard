import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const WeeklyActivity = () => {
  const [activeTab, setActiveTab] = useState("users");

  const data = {
    users: [
      { day: "Mon", value: 2500 },
      { day: "Tue", value: 1500 },
      { day: "Wed", value: 10000 },
      { day: "Thu", value: 4000 },
      { day: "Fri", value: 5000 },
      { day: "Sat", value: 3500 },
      { day: "Sun", value: 4200 },
    ],
    sessions: [
      { day: "Mon", value: 2000 },
      { day: "Tue", value: 3000 },
      { day: "Wed", value: 7000 },
      { day: "Thu", value: 5000 },
      { day: "Fri", value: 6000 },
      { day: "Sat", value: 4000 },
      { day: "Sun", value: 3000 },
    ],
    events: [
      { day: "Mon", value: 1000 },
      { day: "Tue", value: 2000 },
      { day: "Wed", value: 8000 },
      { day: "Thu", value: 3000 },
      { day: "Fri", value: 4500 },
      { day: "Sat", value: 2500 },
      { day: "Sun", value: 3200 },
    ],
  };

  return (
    <div className="bg-white rounded-2xl shadow p-5 md:p-7 w-full mt-8">
      <h2 className="text-xl md:text-2xl font-semibold mb-4">Weekly Activity</h2>

      {/* Tabs */}
      <div className="flex gap-4 bg-gray-100 p-2 rounded-lg w-full max-w-xs mb-6">
        {["users", "sessions", "events"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 rounded-md text-sm font-medium ${
              activeTab === tab ? "bg-white shadow" : "text-gray-500"
            }`}
          >
            {tab[0].toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Chart */}
      <div className="w-full h-64 md:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data[activeTab]}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis  />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#6366F1"
              strokeWidth={2}
              dot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default WeeklyActivity;

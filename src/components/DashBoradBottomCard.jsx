import React from "react";
import { SparklesIcon } from "@heroicons/react/24/outline";

const DashBoradBottomCard = () => {
  return (
    <div className="bg-white rounded-2xl shadow p-6 md:p-8 w-full mt-8">
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <SparklesIcon className="h-5 w-5 text-indigo-700" />
        <h2 className="text-xl md:text-3xl font-semibold">Real-time Activity</h2>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center md:text-left">
        {/* Active Users */}
        <div>
          <p className="text-gray-500 text-sm md:text-base">Active Users Now</p>
          <p className="text-3xl md:text-4xl font-semibold text-indigo-700 mt-1">
            1,247
          </p>
        </div>

        {/* Events This Hour */}
        <div>
          <p className="text-gray-500 text-sm md:text-base">Events This Hour</p>
          <p className="text-3xl md:text-4xl font-semibold text-sky-500 mt-1">
            8,943
          </p>
        </div>

        {/* Avg Session Duration */}
        <div>
          <p className="text-gray-500 text-sm md:text-base">
            Avg. Session Duration
          </p>
          <p className="text-3xl md:text-4xl font-semibold text-green-600 mt-1">
            4m 32s
          </p>
        </div>
      </div>
    </div>
  );
};

export default DashBoradBottomCard;

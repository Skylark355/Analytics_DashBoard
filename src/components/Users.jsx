import React from "react";
import { useState } from "react";
import {
  MagnifyingGlassIcon,
  FunnelIcon,
  ChevronDownIcon,
  ArrowDownTrayIcon,
  UserPlusIcon,
} from "@heroicons/react/24/outline";

const Users = () => {
  const [statusOpen, setStatusOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState("All Status");
  return (
    <div className="w-full bg-white rounded-xl border border-gray-200 p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">


      <div className="flex-1">
        <div className="flex items-center gap-2 w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2">
          <MagnifyingGlassIcon className="w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search users..."
            className="w-full bg-transparent outline-none text-gray-700"
          />
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">

        {/* Status Filter Dropdown */}
        <div className="relative">
          <button
            onClick={() => setStatusOpen(!statusOpen)}
            className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-4 py-2 hover:bg-gray-50 transition"
          >
            <FunnelIcon className="w-5 h-5 text-gray-500" />
            <span className="text-gray-700 text-sm">{selectedStatus}</span>
            <ChevronDownIcon className="w-4 h-4 text-gray-500" />
          </button>

    
          {statusOpen && (
            <div className="absolute mt-2 w-40 bg-white border border-gray-200 rounded-lg shadow-md z-20">
              {["All Status", "Active", "Inactive"].map((status) => (
                <button
                  key={status}
                  onClick={() => {
                    setSelectedStatus(status);
                    setStatusOpen(false);
                  }}
                  className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50"
                >
                  {status}
                </button>
              ))}
            </div>
          )}
        </div>

        <button className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-4 py-2 hover:bg-gray-50 transition">
          <ArrowDownTrayIcon className="w-5 h-5 text-gray-600" />
          <span className="text-gray-700 text-sm">Export</span>
        </button>
      </div>
    </div>
  );
};

export default Users;

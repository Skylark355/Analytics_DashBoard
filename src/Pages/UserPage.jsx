import React from "react";
import { UserPlusIcon } from "@heroicons/react/24/outline";
import Users from "../components/Users";

const UserPage = () => {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        {/* Left section */}
        <div>
          <h1 className="text-3xl font-semibold text-gray-900">Users</h1>
          <p className="text-lg text-gray-500">
            Manage and analyze your user base
          </p>
        </div>

        {/* Add User Button */}
        <button
          className="flex items-center gap-2 bg-indigo-700 hover:bg-indigo-300 cursor-pointer 
        text-white px-4 py-2 rounded-lg transition-all shadow-sm"
        >
          <UserPlusIcon className="w-5 h-5" />
          Add User
        </button>
      </div>

      <Users />
    </div>
  );
};

export default UserPage;

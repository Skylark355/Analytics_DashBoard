import { BellIcon, MagnifyingGlassIcon, UserIcon } from "@heroicons/react/24/outline";

export default function TopBar() {
  return (
    <div className="w-full bg-white border border-gray-300 px-6 py-4 flex items-center justify-between z-50">
      
      {/* Search Box */}
      <div className="flex items-center gap-3 bg-gray-50 px-4 py-2 rounded-xl w-full max-w-md border border-gray-300">
        <MagnifyingGlassIcon className="h-5 w-5 text-gray-500" />
        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent focus:outline-none w-full text-gray-700"
        />
      </div>

      {/* Right side icons */}
      <div className="flex items-center gap-6 ml-4">
        
        {/* Notification Bell + Badge */}
        <div className="relative cursor-pointer">
          <BellIcon className="h-5 w-5 text-gray-700 hover:text-indigo-700 transition" />
          
          <span className="absolute -top-3 -right-4 bg-indigo-700 text-white text-xs font-semibold w-5 h-5 flex items-center justify-center rounded-full">
            3
          </span>
        </div>

        {/* Profile Icon */}
        <div className="h-10 w-10 bg-indigo-700 text-white rounded-full flex items-center justify-center cursor-pointer hover:bg-indigo-700 transition">
          <UserIcon className="h-5 w-5" />
        </div>
      </div>

    </div>
  );
}

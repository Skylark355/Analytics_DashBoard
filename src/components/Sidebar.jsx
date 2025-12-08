import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Squares2X2Icon,
  UserIcon,
  ChartBarIcon,
  ClockIcon,
  Cog6ToothIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

const SidebarMenu = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation(); // to detect current path

  const menuItems = [
    { name: "Dashboard", icon: <Squares2X2Icon className="h-6 w-6" />, path: "/" },
    { name: "Users", icon: <UserIcon className="h-6 w-6" />, path: "/users" },
    { name: "Events", icon: <ChartBarIcon className="h-6 w-6" />, path: "/events" },
    { name: "Sessions", icon: <ClockIcon className="h-6 w-6" />, path: "/sessions" },
    { name: "Settings", icon: <Cog6ToothIcon className="h-6 w-6" />, path: "/settings" },
  ];

  return (
    <>
      {/* Mobile toggle button */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-purple-600 text-white rounded-md"
        onClick={() => setOpen(true)}
      >
        <Bars3Icon className="h-6 w-6" />
      </button>

      {/* Overlay (mobile) */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0  w-64 bg-white border border-gray-300 z-50 p-4
          transform transition-transform duration-300 ease-in-out
          ${open ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 lg:static`}
      >
        {/* Close button (mobile only) */}
        <button
          className="lg:hidden absolute top-4 right-4 text-gray-600"
          onClick={() => setOpen(false)}
        >
          <XMarkIcon className="h-6 w-6" />
        </button>

        {/* Title */}
        <h1 className="text-center text-2xl font-semibold text-indigo-700 mb-8 mt-3">
          Analytics
        </h1>

        {/* Menu */}
        <nav className="space-y-1">
          {menuItems.map((item, i) => {
            const isActive = location.pathname === item.path; // dynamic active
            return (
              <Link
                key={i}
                to={item.path}
                onClick={() => setOpen(false)} // close sidebar on mobile
                className={`flex items-center gap-3 px-4 py-2 rounded-xl cursor-pointer
                  ${isActive ? "bg-indigo-100 text-indigo-800" : "text-gray-700 hover:bg-gray-100"}`}
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
};

export default SidebarMenu;

import { Outlet } from "react-router-dom";

import TopBar from "./TopBar";
import SideBar from "../Pages/SideBar";

export default function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <SideBar  />

      {/* Right section: topbar + page content */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <TopBar />

        {/* Page Content */}
        <main className="flex-1 p-4">
          <Outlet /> {/* Nested route content will render here */}
        </main>
      </div>
    </div>
  );
}

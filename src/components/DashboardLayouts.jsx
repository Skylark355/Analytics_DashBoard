import { Outlet } from "react-router-dom";
// import Sidebar from "./Sidebar";
// import Sidebar from "./Sidebar";
// import Sidebar from "./sidebar";
import TopBar from "./TopBar";

import SidebarMenu from "./sidebar.jsx";
// import SidebarMenu from "./sidebar";
// import Sidebar from "./sidebar/SideBar.jsx";
// import Sidebar from "./sidebar";

export default function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
<SidebarMenu />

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

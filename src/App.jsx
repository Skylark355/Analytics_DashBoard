import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DashboardLayout from "./components/DashboardLayouts";
import UserPage from "./Pages/UserPage";
import DashBoardPage from "./Pages/DashBoardPage";
import EventPage from "./Pages/EventPage";
import SessionPage from "./Pages/SessionPage";
import SettingsPage from "./Pages/SettingsPage";

const App = () => {
  return (
       <Router>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<DashBoardPage />} />
          <Route path="users" element={<UserPage />} />
          <Route path="events" element={<EventPage />} />
          <Route path="sessions" element={<SessionPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;

import React from "react";
import settings from "./settings.js";
import Sidebar from "./components/SideBar.jsx";

const Notifications = () => {
  return (
    <div className={`flex h-screen w-screen ${settings.darkMode}`}>
      {/* 1. Sidebar Component */}
      <Sidebar />

      {/* 2. Empty Main Content Area (flex-1 ensures it fills the rest of the screen) */}
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="p-8">
          <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em]">
            Dashboard Content
          </h1>
          <p
            className={`${settings.emailText} text-base font-normal leading-normal mt-2`}
          >
            Your main area is empty, waiting for new components!
          </p>
          {/* The rest of the content area is intentionally left empty */}
        </div>
      </main>
    </div>
  );
};

export default Notifications;

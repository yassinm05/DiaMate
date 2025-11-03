import React from "react";
import settings from "./settings.js";
import Sidebar from "./components/SideBar";
import HomeHeader from "./components/HomeHeader";
import GlucoseCards from "./components/GlucoseCards";
import ChatAi from "./components/ChatAi";

const App = () => {
  return (
    <div className={`flex h-screen w-screen ${settings.darkMode}`}>
      {/* 1. Sidebar Component */}
      <Sidebar />

      {/* 2. Main Content Area */}
      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          {/* Header Section */}
          <HomeHeader />

          {/* Main Grid Layout */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Left Column (Glucose Data) */}
            <GlucoseCards />

            {/* Right Column (AI Chat) */}
            <ChatAi />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;

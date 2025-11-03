// src/components/HomeHeader.jsx
import React from "react";
import settings from "../settings";

const HomeHeader = () => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex flex-col gap-2">
        <h1
          className={`${settings.activeText} text-4xl font-black leading-tight tracking-[-0.033em]`}
        >
          Home
        </h1>
        <p
          className={`${settings.emailText} text-base font-normal leading-normal`}
        >
          Your glucose overview and AI assistant.
        </p>
      </div>
      <div className="flex flex-1 justify-end gap-3 flex-wrap">
        <button
          className={`flex min-w-[84px] cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-lg h-10 px-4 ${settings.activeBg} ${settings.activeText} text-sm font-bold leading-normal tracking-[0.015em] hover:bg-[#3b5445]`}
        >
          <span className="material-symbols-outlined text-base">add</span>
          <span className="truncate">New Log</span>
        </button>
      </div>
    </div>
  );
};

export default HomeHeader;

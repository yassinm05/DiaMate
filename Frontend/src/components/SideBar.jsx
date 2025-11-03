import React, { useState } from "react";
// Assuming you are using react-router-dom for routing
// If not, you can get the current path using window.location.pathname directly
import { useLocation } from "react-router-dom";
import {
  Home,
  Utensils,
  Activity,
  BarChart,
  Bell,
  Settings,
  Diamond,
  Menu, // Import Menu for burger icon
  X, // Import X for close icon
} from "lucide-react";

// Import the settings file to use theme colors
import settings from "../settings.js";

// Destructure the necessary color utility classes for easier use
const {
  sidebarBg,
  borderDark,
  accentGreen,
  activeBg,
  inactiveText,
  hoverBg,
  activeText,
  emailText,
} = settings;

// Define the main navigation items with their actual routes
const navItems = [
  {
    name: "Home",
    icon: Home,
    href: "/app", // Matches localhost/app
  },
  {
    name: "Food Log",
    icon: Utensils,
    href: "/food", // Matches localhost/food
  },
  {
    name: "Activity",
    icon: Activity,
    href: "/activity", // Matches localhost/activity
  },
  {
    name: "Reports",
    icon: BarChart,
    href: "/reports", // Matches localhost/reports
  },
];

// Define the footer/utility items with their actual routes
const utilityItems = [
  {
    name: "Notifications",
    icon: Bell,
    href: "/notifications", // Matches localhost/notifications
  },
  {
    name: "Settings",
    icon: Settings,
    href: "/settings", // Matches localhost/settings
  },
];

const Sidebar = () => {
  // Use useLocation to get the current path for automatic active state
  const location = useLocation();
  const currentPath = location.pathname;

  // State to manage the visibility of the mobile menu
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const userAvatarUrl =
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDWro2AD5aH7c4zZ5582__ptD5cFBtKcLVnS63z-5Bx7d0zYDMPmbBaDtz6P3npjlwVLC3t308LZ7is6GTCWME831AhfjwzUEXfzreT19ZvdgdBFZ2ucfnmZsTUyj1RJ0FHinGdBhMPve0U7046dm2iygEBznhHcv2WTmiaTl9d8-Fw36F982tNtFu-zNiqqJEd_TGwceT5svwSO5YegmaWQgxhIAlUwewOcvUzP1ccKzbhSERGUbiieARzS05u_fPvQr33Dx_agqqm";

  /**
   * Helper function to determine if a sidebar item is active.
   */
  const isItemActive = (href) => {
    // Special handling for the base route like "/app" to ensure it's not active on every sub-route
    if (href === "/app") {
      return currentPath === href;
    }
    // For all other routes, check if the current path starts with the item's href
    return currentPath.startsWith(href);
  };

  // Helper component for the content shared between desktop and mobile sidebar
  const SidebarContent = ({ onClose }) => (
    <div className="flex flex-col justify-between h-full">
      {/* Logo Section */}
      <div className="flex items-center gap-2 pt-1 pb-2">
        <Diamond className={`${accentGreen} text-3xl`} />
        <h1
          className={`${activeText} text-xl font-bold font-inter tracking-tight`}
        >
          Diamate
        </h1>
        {/* Close button (only visible in mobile drawer) */}
        <button
          onClick={onClose}
          className={`p-2 rounded-full lg:hidden ml-auto ${inactiveText} hover:${activeText} hover:${hoverBg}`}
          aria-label="Close sidebar menu"
        >
          <X className="text-2xl" />
        </button>
      </div>

      <div className="flex flex-col gap-2 grow mt-4">
        {/* Main Navigation Links */}
        {navItems.map((item) => {
          const isActive = isItemActive(item.href);
          return (
            <a
              key={item.name}
              className={`flex items-center gap-3 rounded-xl px-3 py-2 transition-colors duration-150 ${
                isActive
                  ? `${activeBg} ${activeText} shadow-lg` // Active state
                  : `${inactiveText} ${hoverBg} hover:${activeText}` // Inactive state
              }`}
              href={item.href}
              onClick={onClose} // Close menu on link click (for mobile)
            >
              <item.icon className="text-xl" />
              <p className="text-sm font-medium leading-normal">{item.name}</p>
            </a>
          );
        })}
      </div>

      {/* Bottom Utility Links and Profile */}
      <div className="flex flex-col gap-2 mt-auto pt-4">
        {utilityItems.map((item) => {
          const isActive = isItemActive(item.href);
          return (
            <a
              key={item.name}
              className={`flex items-center gap-3 rounded-xl px-3 py-2 transition-colors duration-150 ${
                isActive
                  ? `${activeBg} ${activeText} shadow-lg` // Active state
                  : `${inactiveText} ${hoverBg} hover:${activeText}` // Inactive state
              }`}
              href={item.href}
              onClick={onClose} // Close menu on link click (for mobile)
            >
              <item.icon className="text-xl" />
              <p className="text-sm font-medium leading-normal">{item.name}</p>
            </a>
          );
        })}

        {/* User Profile Info */}
        <div className={`mt-4 flex gap-3 border-t ${borderDark} pt-4`}>
          <div
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 shrink-0"
            role="img"
            aria-label="User avatar image"
            style={{ backgroundImage: `url("${userAvatarUrl}")` }}
          ></div>
          <div className="flex flex-col overflow-hidden">
            <h1
              className={`${activeText} text-base font-medium leading-normal truncate`}
            >
              Yousef Elaqqad
            </h1>
            <p
              className={`${emailText} text-sm font-normal leading-normal truncate`}
            >
              yousefelaqqad@gmail.com
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Burger Menu Button (visible on small screens, fixed to top left) */}
      <button
        onClick={() => setIsMobileMenuOpen(true)}
        className={`p-2 fixed top-4 left-4 z-40 lg:hidden ${inactiveText} hover:${activeText} hover:${hoverBg} rounded-full transition-colors`}
        aria-label="Open sidebar menu"
      >
        <Menu className="text-3xl" />
      </button>

      {/* Mobile Sidebar Drawer Overlay (Clicking this closes the menu) */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      )}

      {/* Mobile Sidebar Drawer (The actual menu that slides in) */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 lg:hidden w-64 ${sidebarBg} p-4 flex flex-col ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <SidebarContent onClose={() => setIsMobileMenuOpen(false)} />
      </aside>

      {/* Desktop Sidebar (The original component, visible only on large screens) */}
      <aside
        // The original desktop sidebar classes
        className={`hidden lg:flex w-64 shrink-0 flex-col gap-y-6 border-r ${borderDark} ${sidebarBg} p-4`}
      >
        {/* We pass a no-op function for onClose as it's not needed for desktop */}
        <SidebarContent onClose={() => {}} />
      </aside>
    </>
  );
};
export default Sidebar;

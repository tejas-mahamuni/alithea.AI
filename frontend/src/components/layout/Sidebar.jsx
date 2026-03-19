import React from "react";
import { NavLink } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import SidebarToggleIcon from "../icons/SidebarToggleIcon";

/**
 * Sidebar Component
 * Collapsible navigation sidebar with glass effect
 * Expanded: 240px | Collapsed: 70px
 */

const navItems = [
  { path: "/dashboard", label: "Dashboard", icon: "dashboard" },
  { path: "/detect/text", label: "Text Detection", icon: "description" },
  { path: "/detect/image", label: "Image Detection", icon: "image" },
];

const bottomNavItems = [
  { path: "/profile", label: "Profile", icon: "person" },
  { path: "/settings", label: "Settings", icon: "settings" },
];

export default function Sidebar({ isOpen, setIsOpen }) {
  const { isDarkMode } = useTheme();

  return (
    <aside
      className={`
        fixed left-0 top-0 h-screen z-50 md:relative md:z-auto
        transition-all duration-300 ease-out
        ${isOpen ? "w-60" : "w-20"}
        glass-sidebar rounded-0 md:rounded-0
        flex flex-col justify-between p-4
        md:bg-white/60 md:dark:bg-slate-900/60
        md:backdrop-blur-xl
        md:border-r md:border-white/20 md:dark:border-white/5
        shadow-lg md:shadow-none
        overflow-hidden
      `}
    >
      {/* Top Section - Toggle and Logo */}
      <div className="flex flex-col gap-3 items-center">
        {/* Toggle Button - Above Logo */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="hidden md:flex items-center justify-center w-10 h-10 rounded-lg hover:scale-105 active:scale-95 transition-all duration-300 flex-shrink-0 text-slate-700 dark:text-slate-300 relative group backdrop-blur-md"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)",
            boxShadow:
              "inset 0 1px 2px rgba(255,255,255,0.2), 0 4px 12px rgba(0,0,0,0.08)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
          title={isOpen ? "Collapse sidebar" : "Expand sidebar"}
        >
          <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <SidebarToggleIcon className="w-5 h-5 relative z-10" />
        </button>

        {/* Mobile Close Button */}
        <button
          onClick={() => setIsOpen(false)}
          className="md:hidden flex items-center justify-center w-8 h-8 rounded-lg hover:bg-white/40 dark:hover:bg-white/10 transition-colors flex-shrink-0"
          title="Close sidebar"
        >
          <span className="material-symbols-outlined text-lg">close</span>
        </button>

        {/* Logo & Brand Name - Always Visible */}
        <div
          className={`flex items-center gap-3 px-3 min-w-0 ${isOpen ? "justify-start w-full" : "justify-center"}`}
        >
          <img
            src={isDarkMode ? "/favicon_dark.png" : "/favicon_light.png"}
            alt="alithea.AI"
            className="rounded-lg transition-all duration-300 flex-shrink-0 w-10 h-10"
          />
          {isOpen && (
            <h1 className="text-lg font-bold tracking-tight whitespace-nowrap overflow-hidden text-ellipsis">
              alithea.AI
            </h1>
          )}
        </div>

        {/* Divider */}
        <div className="border-t border-slate-200/40 dark:border-slate-700/40 w-full"></div>

        {/* Main Navigation Items */}
        <nav className="flex flex-col gap-2 w-full">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `
                flex items-center justify-center
                transition-all duration-300
                relative group
                ${isOpen ? "px-3 py-3 rounded-xl w-full" : "w-12 h-12 rounded-xl"}
                ${
                  isActive
                    ? "text-white shadow-lg shadow-primary/30 rounded-xl"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
                }
              `
              }
              style={({ isActive }) => {
                if (isActive) {
                  return {
                    background:
                      "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)",
                    boxShadow:
                      "inset 0 1px 2px rgba(255,255,255,0.2), 0 4px 12px rgba(0,0,0,0.08)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    backdropFilter: "blur(8px)",
                  };
                }
                return {};
              }}
              title={!isOpen ? item.label : undefined}
            >
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              {/* Fixed icon container */}
              <div className="w-10 h-10 flex items-center justify-center flex-shrink-0 relative z-10">
                <span className="material-symbols-outlined flex-shrink-0 text-xl">
                  {item.icon}
                </span>
              </div>

              {/* Text label with smooth transition */}
              <span
                className={`font-medium text-sm whitespace-nowrap transition-all duration-300 overflow-hidden ${
                  isOpen ? "w-auto opacity-100 ml-3" : "w-0 opacity-0"
                }`}
              >
                {item.label}
              </span>

              {/* Tooltip on hover when collapsed */}
              {!isOpen && (
                <div
                  className="
                    absolute left-full ml-2 px-3 py-1.5 rounded-lg
                    bg-slate-900 dark:bg-slate-800 text-white text-xs font-medium
                    opacity-0 group-hover:opacity-100 group-hover:visible invisible
                    transition-opacity duration-200 pointer-events-none z-50
                    whitespace-nowrap
                  "
                >
                  {item.label}
                </div>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Bottom Section - Profile, Settings */}
      <div className="flex flex-col gap-2 w-full">
        {/* Divider */}
        <div className="border-t border-slate-200/40 dark:border-slate-700/40"></div>

        {/* Bottom Navigation Items - Profile & Settings */}
        <nav className="flex flex-col gap-2 w-full">
          {bottomNavItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `
                flex items-center justify-center
                transition-all duration-300
                relative group
                ${isOpen ? "px-3 py-3 rounded-xl w-full" : "w-12 h-12 rounded-xl"}
                ${
                  isActive
                    ? "text-white shadow-lg shadow-primary/30 rounded-xl"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
                }
              `
              }
              style={({ isActive }) => {
                if (isActive) {
                  return {
                    background:
                      "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)",
                    boxShadow:
                      "inset 0 1px 2px rgba(255,255,255,0.2), 0 4px 12px rgba(0,0,0,0.08)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    backdropFilter: "blur(8px)",
                  };
                }
                return {};
              }}
              title={!isOpen ? item.label : undefined}
            >
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              {/* Fixed icon container */}
              <div className="w-10 h-10 flex items-center justify-center flex-shrink-0 relative z-10">
                <span className="material-symbols-outlined flex-shrink-0 text-xl">
                  {item.icon}
                </span>
              </div>

              {/* Text label with smooth transition */}
              <span
                className={`font-medium text-sm whitespace-nowrap transition-all duration-300 overflow-hidden ${
                  isOpen ? "w-auto opacity-100 ml-3" : "w-0 opacity-0"
                }`}
              >
                {item.label}
              </span>

              {/* Tooltip on hover when collapsed */}
              {!isOpen && (
                <div
                  className="
                    absolute left-full ml-2 px-3 py-1.5 rounded-lg
                    bg-slate-900 dark:bg-slate-800 text-white text-xs font-medium
                    opacity-0 group-hover:opacity-100 group-hover:visible invisible
                    transition-opacity duration-200 pointer-events-none z-50
                    whitespace-nowrap
                  "
                >
                  {item.label}
                </div>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
    </aside>
  );
}

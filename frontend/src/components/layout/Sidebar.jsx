import React from "react";
import { NavLink } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import SidebarToggleIcon from "../icons/SidebarToggleIcon";
import { useAuth } from "../../context/AuthContext";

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
  const { user } = useAuth();

  return (
    <aside
      className={`
        fixed left-0 top-0 h-screen z-50 md:relative md:z-auto
        transition-all duration-300 ease-out
        ${isOpen ? "w-60" : "w-20"}
        glass-sidebar rounded-0 md:rounded-0
        flex flex-col justify-between p-3.5
        md:bg-white/60 md:dark:bg-neutral-900/60
        md:backdrop-blur-xl
        md:border-r md:border-white/20 md:dark:border-white/5
        shadow-lg md:shadow-none
        overflow-hidden
      `}
    >
      {/* Top Section - Toggle and Logo */}
      <div className="flex flex-col gap-2.5 items-center">
        {/* Toggle Button - Above Logo */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="hidden md:flex items-center justify-center w-9 h-9 rounded-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex-shrink-0 text-slate-700 dark:text-slate-300 relative group backdrop-blur-md"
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
          <SidebarToggleIcon className="w-4.5 h-4.5 relative z-10" />
        </button>

        {/* Mobile Close Button */}
        <button
          onClick={() => setIsOpen(false)}
          className="md:hidden flex items-center justify-center w-7 h-7 rounded-lg hover:bg-white/40 dark:hover:bg-white/10 transition-colors flex-shrink-0"
          title="Close sidebar"
        >
          <span className="material-symbols-outlined text-base">close</span>
        </button>

        {/* Logo & Brand Name - Always Visible */}
        <div
          className={`flex items-center gap-2.5 px-3 min-w-0 ${isOpen ? "justify-start w-full" : "justify-center"}`}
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
        <div className="border-t border-slate-200/40 dark:border-neutral-700/40 w-full"></div>

        {/* Main Navigation Items */}
        <nav className="flex flex-col gap-2.5 w-full">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `
                flex items-center ${isOpen ? "justify-start" : "justify-center"}
                transition-all duration-300
                relative group
                ${isOpen ? "px-2.5 py-2.5 rounded-xl w-full" : "w-12 h-12 rounded-xl"}
                ${
                  isActive
                    ? isDarkMode
                      ? "text-white shadow-lg shadow-primary/30 rounded-xl"
                      : "text-slate-900 shadow-lg shadow-primary/30 rounded-xl"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
                }
              `
              }
              style={({ isActive }) => {
                if (isActive) {
                  return {
                    background: isDarkMode
                      ? "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)"
                      : "linear-gradient(135deg, rgba(59,130,246,0.25) 0%, rgba(59,130,246,0.15) 100%)",
                    boxShadow: isDarkMode
                      ? "inset 0 1px 2px rgba(255,255,255,0.2), 0 4px 12px rgba(0,0,0,0.08)"
                      : "inset 0 1px 2px rgba(59,130,246,0.3), 0 4px 12px rgba(59,130,246,0.15)",
                    border: isDarkMode
                      ? "1px solid rgba(255,255,255,0.1)"
                      : "1px solid rgba(59,130,246,0.4)",
                    backdropFilter: "blur(8px)",
                  };
                }
                return {};
              }}
              title={!isOpen ? item.label : undefined}
            >
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              <div className="w-9 h-9 flex items-center justify-center flex-shrink-0 relative z-10">
                <span className="material-symbols-outlined flex-shrink-0 text-base">
                  {item.icon}
                </span>
              </div>

              <span
                className={`font-medium text-xs whitespace-nowrap transition-all duration-300 overflow-hidden ${
                  isOpen ? "w-auto opacity-100 ml-2.5" : "w-0 opacity-0"
                }`}
              >
                {item.label}
              </span>

              {!isOpen && (
                <div
                  className="
                    absolute left-full ml-2 px-3 py-1 rounded-lg
                    bg-slate-900 dark:bg-neutral-800 text-white text-xs font-medium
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
      <div className="flex flex-col gap-2.5 w-full">
        {/* Divider */}
        <div className="border-t border-slate-200/40 dark:border-neutral-700/40"></div>

        <nav className="flex flex-col gap-2 w-full">
          {bottomNavItems.map((item) => {
            const displayLabel = (item.label === "Profile" && !user) ? "Login" : item.label;
            const displayIcon = (item.label === "Profile" && !user) ? "login" : item.icon;
            
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `
                  flex items-center ${isOpen ? "justify-start" : "justify-center"}
                  transition-all duration-300
                  relative group
                  ${isOpen ? "px-2.5 py-2.5 rounded-xl w-full" : "w-12 h-12 rounded-xl"}
                  ${
                    isActive
                      ? isDarkMode
                        ? "text-white shadow-lg shadow-primary/30 rounded-xl"
                        : "text-slate-900 shadow-lg shadow-primary/30 rounded-xl"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
                  }
                `
                }
                style={({ isActive }) => {
                  if (isActive) {
                    return {
                      background: isDarkMode
                        ? "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)"
                        : "linear-gradient(135deg, rgba(59,130,246,0.25) 0%, rgba(59,130,246,0.15) 100%)",
                      boxShadow: isDarkMode
                        ? "inset 0 1px 2px rgba(255,255,255,0.2), 0 4px 12px rgba(0,0,0,0.08)"
                        : "inset 0 1px 2px rgba(59,130,246,0.3), 0 4px 12px rgba(59,130,246,0.15)",
                      border: isDarkMode
                        ? "1px solid rgba(255,255,255,0.1)"
                        : "1px solid rgba(59,130,246,0.4)",
                      backdropFilter: "blur(8px)",
                    };
                  }
                  return {};
                }}
                title={!isOpen ? displayLabel : undefined}
              >
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div className="w-9 h-9 flex items-center justify-center flex-shrink-0 relative z-10">
                  <span className="material-symbols-outlined flex-shrink-0 text-base">
                    {displayIcon}
                  </span>
                </div>

                <span
                  className={`font-medium text-xs whitespace-nowrap transition-all duration-300 overflow-hidden ${
                    isOpen ? "w-auto opacity-100 ml-2.5" : "w-0 opacity-0"
                  }`}
                >
                  {displayLabel}
                </span>

                {!isOpen && (
                  <div
                    className="
                      absolute left-full ml-2 px-3 py-1.5 rounded-lg
                      bg-slate-900 dark:bg-neutral-800 text-white text-xs font-medium
                      opacity-0 group-hover:opacity-100 group-hover:visible invisible
                      transition-opacity duration-200 pointer-events-none z-50
                      whitespace-nowrap
                    "
                  >
                    {displayLabel}
                  </div>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}


import React, { useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import IncognitoIcon from "../icons/IncognitoIcon";

/**
 * Floating Controls Component
 * Positioned floating buttons for theme toggle and incognito mode
 * Located in top right corner
 */
export default function FloatingControls() {
  const { isDarkMode, toggleTheme } = useTheme();
  const [incognitoMode, setIncognitoMode] = useState(false);

  return (
    <div className="fixed top-6 right-6 z-40 flex items-center gap-3">
      {/* Incognito/Privacy Mode Button */}
      <button
        onClick={() => setIncognitoMode(!incognitoMode)}
        className={`
          w-12 h-12 rounded-2xl
          flex items-center justify-center
          transition-all duration-300
          font-medium text-sm
          backdrop-blur-xl
          border border-white/30 dark:border-white/10
          shadow-lg
          group
          ${
            incognitoMode
              ? "bg-gradient-to-br from-primary/80 to-primary/60 text-white shadow-primary/50"
              : "bg-white/60 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 hover:bg-white/80 dark:hover:bg-slate-700/80"
          }
        `}
        title="Privacy mode"
      >
        <IncognitoIcon className="w-6 h-6 group-hover:scale-110 transition-transform" />
      </button>

      {/* Dark Mode Toggle Button */}
      <button
        onClick={toggleTheme}
        className={`
          w-12 h-12 rounded-2xl
          flex items-center justify-center
          transition-all duration-300
          font-medium text-sm
          backdrop-blur-xl
          border border-white/30 dark:border-white/10
          shadow-lg
          group
          ${
            isDarkMode
              ? "bg-gradient-to-br from-indigo-500/80 to-indigo-400/60 text-white shadow-indigo-500/50"
              : "bg-gradient-to-br from-amber-400/80 to-amber-300/60 text-white shadow-amber-400/50"
          }
        `}
        title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
      >
        <span className="material-symbols-outlined text-xl group-hover:rotate-12 transition-transform">
          {isDarkMode ? "light_mode" : "dark_mode"}
        </span>
      </button>
    </div>
  );
}

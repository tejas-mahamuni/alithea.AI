import React from "react";

/**
 * Topbar Component
 * Minimal horizontal navigation strip with glass effect
 * Shows current page name and mobile menu toggle
 * Theme and privacy controls moved to FloatingControls component
 */

export default function Topbar({ currentPage, onToggleSidebar, sidebarOpen }) {
  return (
    <header
      className="
        h-14 shrink-0 border-b border-white/10 dark:border-white/5
        bg-white/30 dark:bg-neutral-900/30 backdrop-blur-xl
        flex items-center px-5
        transition-all duration-300
      "
    >
      {/* Left Side - Mobile Menu Toggle and Page Title */}
      <div className="flex items-center gap-3.5">
        {/* Mobile Menu Toggle */}
        <button
          onClick={onToggleSidebar}
          className="md:hidden flex items-center justify-center w-9 h-9 rounded-lg hover:bg-white/60 dark:hover:bg-white/10 transition-colors"
          title="Toggle sidebar"
        >
          <span className="material-symbols-outlined text-base">
            {sidebarOpen ? "menu_open" : "menu"}
          </span>
        </button>

        {/* Page Name Pill */}
        <div
          className="
            px-3.5 py-1.5 rounded-full
            bg-white/60 dark:bg-neutral-800/60
            border border-white/30 dark:border-white/10
            backdrop-blur-md
            flex items-center gap-2
          "
        >
          <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            {currentPage}
          </span>
        </div>
      </div>
    </header>
  );
}

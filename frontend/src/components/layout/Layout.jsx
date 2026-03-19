import React, { useState } from "react";
import Sidebar from "./Sidebar";
import FloatingControls from "./FloatingControls";

/**
 * Global Layout Component
 * Provides a consistent layout structure for all app pages (except Landing)
 * Features: Collapsible sidebar, floating controls, full-height design
 */
export default function Layout({ children, currentPage = "Dashboard" }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50 dark:bg-slate-950 relative">
      {/* Animated Background Blobs */}
      <div className="liquid-blob bg-primary w-[500px] h-[500px] top-[-10%] left-[-5%] rounded-full hidden lg:block"></div>
      <div className="liquid-blob bg-blue-400 w-[400px] h-[400px] bottom-[10%] right-[-5%] rounded-full opacity-20 dark:opacity-10 hidden lg:block"></div>

      {/* Floating Controls (top right) */}
      <FloatingControls />

      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto min-w-0 z-10">{children}</main>
    </div>
  );
}

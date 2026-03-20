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
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50 dark:bg-black relative">
      {/* Animated Background Blobs */}
      <div className="liquid-blob bg-primary w-[450px] h-[450px] top-[-10%] left-[-5%] rounded-full hidden lg:block"></div>
      <div className="liquid-blob bg-blue-400 w-[360px] h-[360px] bottom-[10%] right-[-5%] rounded-full opacity-20 dark:opacity-10 hidden lg:block"></div>

      {/* Floating Controls (top right) */}
      <FloatingControls />

      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto min-w-0 z-10">{children}</main>
    </div>
  );
}

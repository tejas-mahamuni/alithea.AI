import React from "react";
import Layout from "./Layout";
import { useLocation } from "react-router-dom";

/**
 * DashboardLayout - Main layout wrapper for all app pages
 * Provides consistent structure with sidebar, topbar, and content area
 */

const PAGE_TITLES = {
  "/dashboard": "Dashboard",
  "/detect/text": "Text Detection",
  "/detect/image": "Image Detection",
  "/profile": "Profile",
  "/settings": "Settings",
};

export default function DashboardLayout({ children }) {
  const location = useLocation();
  const currentPage = PAGE_TITLES[location.pathname] || "Dashboard";

  return <Layout currentPage={currentPage}>{children}</Layout>;
}

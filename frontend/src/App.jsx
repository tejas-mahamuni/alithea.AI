import React from "react";
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";

// Pages
import LandingPage from "./pages/LandingPage";
import DashboardPage from "./pages/DashboardPage";
import TextDetectionPage from "./pages/TextDetectionPage";
import ImageDetectionPage from "./pages/ImageDetectionPage";
import ProfilePage from "./pages/ProfilePage";
import SettingsPage from "./pages/SettingsPage";

// Layouts
import DashboardLayout from "./components/layout/DashboardLayout";

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          {/* Landing Page - No Layout */}
          <Route path="/" element={<LandingPage />} />

          {/* App Pages - With DashboardLayout (includes Sidebar + Topbar) */}
          <Route
            element={
              <DashboardLayout>
                <Outlet />
              </DashboardLayout>
            }
          >
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/detect/text" element={<TextDetectionPage />} />
            <Route path="/detect/image" element={<ImageDetectionPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;

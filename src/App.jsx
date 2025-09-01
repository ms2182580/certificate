import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import LogIn from "./pages/LogIn";
import Dashboard from "./pages/Dashboard";
import RevokeCertificate from "./pages/RevokeCertificate";
import Progress from "./pages/Progress";
import Results from "./pages/Results";
import AdminPanel from "./components/AdminPanel";
import SignUp from "./pages/SignUp";
import NavBar from "./components/layout/NavBar";
import SideBar from "./components/layout/SideBar";
import ViewCertificate from "./pages/ViewCertificate";
import PreViewCertificate from "./pages/PreViewCertificate";
import ActiveCertificates from "./pages/ActiveCertificates";
import ExpiryCertificates from "./pages/ExpiryCertificates";
import IssueCertificate from "./pages/IssueCertificate";

function DashboardLayout() {
  // Set sidebar to closed by default on mobile, open on medium+ screens
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // Check screen size on mount and resize
  useEffect(() => {
    const checkScreenSize = () => {
      if (window.innerWidth >= 640) { // sm breakpoint
        setIsSidebarOpen(true);
      } else {
        setIsSidebarOpen(false);
      }
    };
    
    // Check on mount
    checkScreenSize();
    
    // Add resize listener
    window.addEventListener('resize', checkScreenSize);
    
    // Cleanup
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);
  
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  
  // Sidebar is 280px when open on mobile, 250px on desktop, 0px when closed
  const sidebarWidth = isSidebarOpen ? (window.innerWidth < 640 ? 280 : 250) : 0;
  
  return (
    <div className="h-screen w-screen relative bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
      <SideBar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      <div style={{ marginLeft: sidebarWidth }} className="transition-all duration-300">
        <NavBar sidebarWidth={sidebarWidth} />
        <main className="p-4 pt-20 min-h-screen bg-transparent">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 shadow-2xl p-6">
            <Routes>
              <Route index element={<Dashboard />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="issue" element={<IssueCertificate />} />
              <Route path="revoke" element={<RevokeCertificate />} />
              <Route path="progress" element={<Progress />} />
              <Route path="results" element={<Results />} />
              <Route path="view-certificate" element={<ViewCertificate />} />
              <Route path="active-certificates" element={<ActiveCertificates/>} />
              <Route path="expiry-certificates" element={<ExpiryCertificates />} />
              <Route path="preview-certificate" element={<PreViewCertificate />} />
              <Route path="admin" element={<AdminPanel />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
        <Routes>
          <Route path="/" element={<LogIn />} />
          <Route path="/login" element={<LogIn />} />
          <Route path="/signup" element={<SignUp />} />
          {/* Dashboard and subroutes */}
          <Route path="/*" element={<DashboardLayout />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

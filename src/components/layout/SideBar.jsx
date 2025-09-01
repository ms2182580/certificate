import React from "react";
import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, ShieldCheck, Ban, Loader, Award, Users, FileSearch, BadgeCheck, Eye } from "lucide-react";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: <LayoutDashboard />, color: "from-blue-500 to-cyan-600" },
  { to: "/issue", label: "Issue Certificate", icon: <ShieldCheck />, color: "from-green-500 to-emerald-600" },
  { to: "/revoke", label: "Revoke Certificate", icon: <Ban />, color: "from-red-500 to-pink-600" },
  { to: "/progress", label: "Progress", icon: <Loader />, color: "from-yellow-500 to-orange-600" },
  { to: "/results", label: "Results", icon: <Award />, color: "from-purple-500 to-indigo-600" },
  { to: "/view-certificate", label: "View Certificate", icon: <FileSearch />, color: "from-teal-500 to-cyan-600" },
  { to: "/active-certificates", label: "Active Certificates", icon: <BadgeCheck />, color: "from-emerald-500 to-teal-600" },
  { to: "/expiry-certificates", label: "Expiry Certificates", icon: <Ban />, color: "from-red-500 to-orange-600" },
  { to: "/preview-certificate", label: "Preview Certificate", icon: <Eye />, color: "from-indigo-500 to-purple-600" },
  { to: "/admin", label: "Admin Panel", icon: <Users />, color: "from-violet-500 to-purple-600" },
];

const SideBar = ({ isOpen, toggleSidebar }) => {
  const location = useLocation();

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 lg:hidden"
          onClick={toggleSidebar}
        />
      )}
      
      {/* Sidebar Toggle Button - always visible with higher z-index */}
      <button
        onClick={toggleSidebar}
        className="fixed top-4 left-4 z-[60] p-2.5 sm:p-2 bg-white/10 backdrop-blur-lg border border-white/20 rounded-lg sm:rounded-md hover:bg-white/20 focus:outline-none text-white transition-all duration-300 touch-manipulation shadow-lg"
      >
        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
      </button>
      
      {/* Sidebar Content */}
      <div
        className={`fixed left-0 top-0 h-screen bg-gradient-to-b from-blue-900 via-purple-900 to-indigo-900 text-white transition-all duration-300 z-40 ${
          isOpen ? 'w-[280px] sm:w-[250px]' : 'w-0'
        } flex flex-col items-center shadow-2xl overflow-hidden`}
      >
        <nav className={`flex-1 w-full ${isOpen ? 'mt-20 sm:mt-16' : 'mt-0'} pt-0`}>
          <ul className={`space-y-1 sm:space-y-2 flex flex-col ${isOpen ? 'items-start pl-3 sm:pl-4 pr-2' : 'items-center'}`}>
            {links.map((link) => {
              const isActive = location.pathname === link.to;
              return (
                <li key={link.to} className="w-full">
                  <Link
                    to={link.to}
                    className={`group flex items-center gap-2 sm:gap-3 p-3 sm:p-2 rounded-lg sm:rounded-md hover:bg-white/10 transition-all duration-300 w-full relative overflow-hidden touch-manipulation ${
                      isActive ? "bg-white/20 backdrop-blur-lg border border-white/30" : ""
                    } ${isOpen ? 'justify-start' : 'justify-center'}`}
                  >
                    {/* Active Indicator */}
                    {isActive && (
                      <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${link.color} rounded-r-full`}></div>
                    )}
                    
                    {/* Icon Container */}
                    <div className={`w-6 h-6 sm:w-5 sm:h-5 flex items-center justify-center transition-all duration-300 ${
                      isActive 
                        ? `bg-gradient-to-r ${link.color} rounded-lg p-1 shadow-lg` 
                        : 'group-hover:bg-white/10 rounded-lg p-1'
                    }`}>
                      <span className={`w-6 h-6 sm:w-5 sm:h-5 flex items-center justify-center ${
                        isActive ? 'text-white' : 'text-blue-200 group-hover:text-white'
                      }`}>
                        {link.icon}
                      </span>
                    </div>
                    
                    {/* Label */}
                    {isOpen && (
                      <span className={`text-sm sm:text-sm font-medium transition-all duration-300 ${
                        isActive ? 'text-white' : 'text-blue-200 group-hover:text-white'
                      }`}>
                        {link.label}
                      </span>
                    )}
                    
                    {/* Hover Effect Overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${link.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-lg sm:rounded-md`}></div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </>
  );
};

export default SideBar;

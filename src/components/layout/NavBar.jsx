import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, Bell, ChevronDown, LogOut, User, Settings, Shield } from "lucide-react";

const NavBar = ({ sidebarWidth = 250 }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 z-50 bg-white/10 backdrop-blur-lg border-b border-white/20 shadow-xl"
      style={{ 
        left: sidebarWidth, 
        right: 0,
        // On mobile, add left padding to avoid overlapping with sidebar toggle
        paddingLeft: sidebarWidth === 0 ? '4rem' : '0'
      }}
    >
      <div className="flex items-center justify-between px-3 py-2 sm:px-4 md:px-6 sm:py-3">
        {/* Left Section - Logo */}
        <Link to="/dashboard" className="flex items-center gap-2 sm:gap-3 group">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
            <Shield className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
          </div>
          <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            WCAMAN
          </span>
        </Link>

        {/* Right Section */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Notification Icon */}
          <button className="relative p-2 sm:p-3 rounded-lg sm:rounded-xl hover:bg-white/10 transition-all duration-300 group">
            <div className="relative">
              <Bell className="w-4 h-4 sm:w-5 sm:h-5 text-white group-hover:text-blue-200 transition-colors duration-300" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 sm:w-3 sm:h-3 bg-gradient-to-r from-red-500 to-pink-600 rounded-full animate-ping"></span>
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 sm:w-3 sm:h-3 bg-gradient-to-r from-red-500 to-pink-600 rounded-full"></span>
            </div>
          </button>

          {/* Auth Links (show if not logged in) */}
          <div className="hidden sm:flex gap-3">
            <Link 
              to="/login" 
              className="px-4 py-2 text-white hover:text-blue-200 transition-all duration-300 rounded-xl hover:bg-white/10 font-medium"
            >
              Login
            </Link>
            <Link 
              to="/signup" 
              className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl transition-all duration-300 font-medium shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Sign Up
            </Link>
          </div>

          {/* User Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-1 sm:gap-2 p-1.5 sm:p-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg sm:rounded-xl focus:outline-none transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <div className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center rounded-md sm:rounded-lg bg-white/20 backdrop-blur-sm font-semibold text-white border border-white/30 text-xs sm:text-sm">
                F
              </div>
              <ChevronDown className={`w-3 h-3 sm:w-4 sm:h-4 transition-transform duration-300 ${dropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {dropdownOpen && (
              <div className="absolute right-0 mt-2 sm:mt-3 w-40 sm:w-48 bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl rounded-xl sm:rounded-2xl z-50 overflow-hidden">
                {/* Dropdown Header */}
                <div className="px-3 sm:px-4 py-2 sm:py-3 border-b border-white/20 bg-white/5">
                  <p className="text-white font-medium text-sm sm:text-base">Falak Mushtaque</p>
                  <p className="text-blue-200 text-xs sm:text-sm">Administrator</p>
                </div>
                
                {/* Dropdown Items */}
                <div className="py-1 sm:py-2">
                  <Link
                    to="/profile"
                    className="flex items-center px-3 sm:px-4 py-2 sm:py-3 hover:bg-white/10 text-white transition-all duration-200 group"
                  >
                    <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-md sm:rounded-lg flex items-center justify-center mr-2 sm:mr-3 group-hover:scale-110 transition-transform duration-200">
                      <User className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                    </div>
                    <span className="font-medium text-sm sm:text-base">Profile</span>
                  </Link>
                  
                  <Link
                    to="/settings"
                    className="flex items-center px-3 sm:px-4 py-2 sm:py-3 hover:bg-white/10 text-white transition-all duration-200 group"
                  >
                    <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-md sm:rounded-lg flex items-center justify-center mr-2 sm:mr-3 group-hover:scale-110 transition-transform duration-200">
                      <Settings className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                    </div>
                    <span className="font-medium text-sm sm:text-base">Settings</span>
                  </Link>
                  
                  <div className="border-t border-white/20 my-1 sm:my-2"></div>
                  
                  <button
                    onClick={() => alert("Logging out...")}
                    className="w-full flex items-center px-3 sm:px-4 py-2 sm:py-3 hover:bg-red-500/20 text-red-300 transition-all duration-200 group"
                  >
                    <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-red-500 to-pink-600 rounded-md sm:rounded-lg flex items-center justify-center mr-2 sm:mr-3 group-hover:scale-110 transition-transform duration-200">
                      <LogOut className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                    </div>
                    <span className="font-medium text-sm sm:text-base">Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Click outside to close dropdown */}
      {dropdownOpen && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setDropdownOpen(false)}
        />
      )}
    </nav>
  );
};

export default NavBar;

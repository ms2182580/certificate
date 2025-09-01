import React from 'react';
import { FilePlus, XCircle, ShieldCheck, Loader2, UserCog } from 'lucide-react';

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 p-2 sm:p-4 md:p-6 space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="text-center mb-6 sm:mb-8 px-2">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2">WCAMAN Dashboard</h1>
        <p className="text-blue-100 text-base sm:text-lg">Certificate Management System</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 md:gap-6">
        <div className="bg-white/10 backdrop-blur-lg p-3 sm:p-4 md:p-6 rounded-xl sm:rounded-2xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2 sm:gap-4 text-center sm:text-left">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg">
              <FilePlus className="text-white" size={20} />
            </div>
            <div className="flex-1">
              <p className="text-xs sm:text-sm text-blue-100">Issued Certificates</p>
              <p className="text-lg sm:text-xl md:text-2xl font-bold text-white">128</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white/10 backdrop-blur-lg p-3 sm:p-4 md:p-6 rounded-xl sm:rounded-2xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2 sm:gap-4 text-center sm:text-left">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-red-500 to-pink-600 rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg">
              <XCircle className="text-white" size={20} />
            </div>
            <div className="flex-1">
              <p className="text-xs sm:text-sm text-blue-100">Revoked Certificates</p>
              <p className="text-lg sm:text-xl md:text-2xl font-bold text-white">14</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white/10 backdrop-blur-lg p-3 sm:p-4 md:p-6 rounded-xl sm:rounded-2xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2 sm:gap-4 text-center sm:text-left">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg">
              <Loader2 className="text-white animate-spin" size={20} />
            </div>
            <div className="flex-1">
              <p className="text-xs sm:text-sm text-blue-100">Pending Requests</p>
              <p className="text-lg sm:text-xl md:text-2xl font-bold text-white">6</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white/10 backdrop-blur-lg p-3 sm:p-4 md:p-6 rounded-xl sm:rounded-2xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2 sm:gap-4 text-center sm:text-left">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg">
              <ShieldCheck className="text-white" size={20} />
            </div>
            <div className="flex-1">
              <p className="text-xs sm:text-sm text-blue-100">System Uptime</p>
              <p className="text-lg sm:text-xl md:text-2xl font-bold text-white">99.9%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Admin Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Issue Certificate */}
        <div className="bg-white/10 backdrop-blur-lg p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-white/20 shadow-xl" style={{ maxHeight: '700px', overflowY: 'auto' }}>
          <h3 className="text-lg sm:text-xl font-bold text-white mb-4 sm:mb-6 flex items-center gap-2">
            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
              <FilePlus className="text-white" size={14} />
            </div>
            <span className="text-base sm:text-lg">Issue New Certificate</span>
          </h3>
          <form className="space-y-3 sm:space-y-4">
            <div className="group">
              <input
                type="text"
                placeholder="User ID"
                className="w-full bg-white/10 border border-white/20 rounded-lg sm:rounded-xl px-3 sm:px-4 py-2 sm:py-3 text-white placeholder-blue-200/70 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
              />
            </div>
            <div className="group">
              <input
                type="text"
                placeholder="Certificate Title"
                className="w-full bg-white/10 border border-white/20 rounded-lg sm:rounded-xl px-3 sm:px-4 py-2 sm:py-3 text-white placeholder-blue-200/70 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg sm:rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] text-sm sm:text-base"
            >
              Issue Certificate
            </button>
          </form>
        </div>

        {/* Revoke Certificate */}
        <div className="bg-white/10 backdrop-blur-lg p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-white/20 shadow-xl">
          <h3 className="text-lg sm:text-xl font-bold text-white mb-4 sm:mb-6 flex items-center gap-2">
            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-red-500 to-pink-600 rounded-lg flex items-center justify-center">
              <XCircle className="text-white" size={14} />
            </div>
            <span className="text-base sm:text-lg">Revoke Certificate</span>
          </h3>
          <form className="space-y-3 sm:space-y-4">
            <div className="group">
              <input
                type="text"
                placeholder="Certificate ID"
                className="w-full bg-white/10 border border-white/20 rounded-lg sm:rounded-xl px-3 sm:px-4 py-2 sm:py-3 text-white placeholder-blue-200/70 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg sm:rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] text-sm sm:text-base"
            >
              Revoke Certificate
            </button>
          </form>
        </div>
      </div>

      {/* Progress & Admin Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Progress */}
        <div className="bg-white/10 backdrop-blur-lg p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-white/20 shadow-xl">
          <h3 className="text-lg sm:text-xl font-bold text-white mb-4 sm:mb-6">Certificate Completion</h3>
          <div className="w-full bg-white/20 rounded-full h-3 sm:h-4 mb-3">
            <div
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 sm:h-4 rounded-full transition-all duration-1000 ease-out"
              style={{ width: '78%' }}
            ></div>
          </div>
          <p className="text-right text-blue-100 font-medium text-sm sm:text-base">78% Completed</p>
        </div>

        {/* Admin Panel Info */}
        <div className="bg-white/10 backdrop-blur-lg p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3 sm:gap-4 text-center sm:text-left">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg">
              <UserCog className="text-white" size={24} />
            </div>
            <div className="flex-1">
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">Admin Panel Access</h3>
              <p className="text-blue-100 text-sm sm:text-base">Manage system users, roles, and access control.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Activity Table */}
      <div className="bg-white/10 backdrop-blur-lg p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-white/20 shadow-xl">
        <h3 className="text-lg sm:text-xl font-bold text-white mb-4 sm:mb-6">Recent Activity</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm text-left">
            <thead>
              <tr className="text-blue-100 border-b border-white/20">
                <th className="py-2 sm:py-3 px-1 sm:px-2">User</th>
                <th className="py-2 sm:py-3 px-1 sm:px-2">Action</th>
                <th className="py-2 sm:py-3 px-1 sm:px-2">Certificate</th>
                <th className="py-2 sm:py-3 px-1 sm:px-2">Date</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-white/10 hover:bg-white/5 transition-colors duration-200">
                <td className="py-2 sm:py-3 px-1 sm:px-2 text-white font-medium text-xs sm:text-sm">Falak</td>
                <td className="py-2 sm:py-3 px-1 sm:px-2">
                  <span className="bg-green-500/20 text-green-300 px-2 sm:px-3 py-1 rounded-full text-xs font-medium">Issued</span>
                </td>
                <td className="py-2 sm:py-3 px-1 sm:px-2 text-blue-100 text-xs sm:text-sm">Digital Security</td>
                <td className="py-2 sm:py-3 px-1 sm:px-2 text-blue-100 text-xs sm:text-sm">July 20, 2025</td>
              </tr>
              <tr className="border-b border-white/10 hover:bg-white/5 transition-colors duration-200">
                <td className="py-2 sm:py-3 px-1 sm:px-2 text-white font-medium text-xs sm:text-sm">Admin</td>
                <td className="py-2 sm:py-3 px-1 sm:px-2">
                  <span className="bg-red-500/20 text-red-300 px-2 sm:px-3 py-1 rounded-full text-xs font-medium">Revoked</span>
                </td>
                <td className="py-2 sm:py-3 px-1 sm:px-2 text-blue-100 text-xs sm:text-sm">SSL Auth</td>
                <td className="py-2 sm:py-3 px-1 sm:px-2 text-blue-100 text-xs sm:text-sm">July 18, 2025</td>
              </tr>
              <tr className="hover:bg-white/5 transition-colors duration-200">
                <td className="py-2 sm:py-3 px-1 sm:px-2 text-white font-medium text-xs sm:text-sm">Student01</td>
                <td className="py-2 sm:py-3 px-1 sm:px-2">
                  <span className="bg-yellow-500/20 text-yellow-300 px-2 sm:px-3 py-1 rounded-full text-xs font-medium">Pending</span>
                </td>
                <td className="py-2 sm:py-3 px-1 sm:px-2 text-blue-100 text-xs sm:text-sm">Course Completion</td>
                <td className="py-2 sm:py-3 px-1 sm:px-2 text-blue-100 text-xs sm:text-sm">July 16, 2025</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

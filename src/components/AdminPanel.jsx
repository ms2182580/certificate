import React, { useState } from "react";

const AdminPanel = () => {
  const [users, setUsers] = useState([
    { id: 1, name: "Falak Mushtaque", email: "falak@example.com", role: "Admin", active: true },
    { id: 2, name: "Ayesha Khan", email: "ayesha@example.com", role: "User", active: false },
    { id: 3, name: "Bilal Ahmed", email: "bilal@example.com", role: "Moderator", active: true },
    { id: 4, name: "Ali Raza", email: "ali.raza@example.com", role: "User", active: true },
    { id: 5, name: "Zainab Fatima", email: "zainab@example.com", role: "Admin", active: false },
    { id: 6, name: "Hassan Noor", email: "hassan@example.com", role: "User", active: true },
    { id: 7, name: "Mehak Javed", email: "mehak@example.com", role: "Moderator", active: false },
    { id: 8, name: "Usman Tariq", email: "usman@example.com", role: "User", active: true },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterRole, setFilterRole] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  const toggleUser = (id) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, active: !u.active } : u))
    );
  };

  const getRoleColor = (role) => {
    switch (role) {
      case "Admin":
        return "from-purple-500 to-indigo-600";
      case "User":
        return "from-blue-500 to-cyan-600";
      case "Moderator":
        return "from-green-500 to-emerald-600";
      default:
        return "from-gray-500 to-gray-600";
    }
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === "all" || user.role === filterRole;
    const matchesStatus = filterStatus === "all" || 
                         (filterStatus === "active" && user.active) ||
                         (filterStatus === "inactive" && !user.active);
    return matchesSearch && matchesRole && matchesStatus;
  });

  const getStats = () => {
    const total = users.length;
    const active = users.filter(u => u.active).length;
    const admins = users.filter(u => u.role === "Admin").length;
    const moderators = users.filter(u => u.role === "Moderator").length;
    return { total, active, admins, moderators };
  };

  const stats = getStats();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
            Admin Panel
          </h1>
          <p className="text-blue-100 text-lg">Manage system users, roles, and access control</p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
          <div className="bg-white/10 backdrop-blur-lg p-4 rounded-2xl border border-white/20 text-center">
            <div className="text-2xl font-bold text-white">{stats.total}</div>
            <div className="text-blue-200 text-sm">Total Users</div>
          </div>
          <div className="bg-white/10 backdrop-blur-lg p-4 rounded-2xl border border-white/20 text-center">
            <div className="text-2xl font-bold text-white">{stats.active}</div>
            <div className="text-blue-200 text-sm">Active Users</div>
          </div>
          <div className="bg-white/10 backdrop-blur-lg p-4 rounded-2xl border border-white/20 text-center">
            <div className="text-2xl font-bold text-white">{stats.admins}</div>
            <div className="text-blue-200 text-sm">Administrators</div>
          </div>
          <div className="bg-white/10 backdrop-blur-lg p-4 rounded-2xl border border-white/20 text-center">
            <div className="text-2xl font-bold text-white">{stats.moderators}</div>
            <div className="text-blue-200 text-sm">Moderators</div>
          </div>
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-white/10 backdrop-blur-lg p-4 rounded-2xl border border-white/20 shadow-xl mb-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            <div className="flex-1 group">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search users by name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent text-white placeholder-blue-200/70 transition-all duration-300 group-hover:bg-white/20"
                />
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/20 to-indigo-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            </div>
            <select 
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
              className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent text-white transition-all duration-300 cursor-pointer"
            >
              <option value="all" className="bg-gray-800 text-white">All Roles</option>
              <option value="Admin" className="bg-gray-800 text-white">Admin</option>
              <option value="Moderator" className="bg-gray-800 text-white">Moderator</option>
              <option value="User" className="bg-gray-800 text-white">User</option>
            </select>
            <select 
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent text-white transition-all duration-300 cursor-pointer"
            >
              <option value="all" className="bg-gray-800 text-white">All Status</option>
              <option value="active" className="bg-gray-800 text-white">Active</option>
              <option value="inactive" className="bg-gray-800 text-white">Inactive</option>
            </select>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 shadow-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-white/20">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-blue-200">User</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-blue-200">Email</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-blue-200">Role</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-blue-200">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-blue-200">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-white/5 transition-colors duration-200">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                          <span className="text-white font-bold text-lg uppercase">
                            {user.name.charAt(0)}
                          </span>
                        </div>
                        <span className="text-white font-medium">{user.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-blue-100">{user.email}</td>
                    <td className="px-6 py-4">
                      <span className={`bg-gradient-to-r ${getRoleColor(user.role)} text-white px-3 py-1 rounded-full text-xs font-medium shadow-lg`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      {user.active ? (
                        <span className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-xs font-medium border border-green-500/30">
                          Active
                        </span>
                      ) : (
                        <span className="bg-red-500/20 text-red-300 px-3 py-1 rounded-full text-xs font-medium border border-red-500/30">
                          Disabled
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => toggleUser(user.id)}
                        className={`text-xs px-4 py-2 rounded-xl transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 ${
                          user.active
                            ? "bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white"
                            : "bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
                        }`}
                      >
                        {user.active ? "Disable" : "Enable"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* No Results Message */}
          {filteredUsers.length === 0 && (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-blue-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <p className="text-blue-200 text-lg">No users found</p>
              <p className="text-blue-100 text-sm">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;

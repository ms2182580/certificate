import React, { useState } from "react";

const ViewCertificate = () => {
  // Sample certificate data (you can replace with real data)
  const [certificates] = useState([
    {
      id: "CERT001",
      name: "Falak Mushtaque",
      course: "Blockchain Security",
      issueDate: "2025-06-15",
      expiryDate: "2026-06-15",
      status: "Active",
      grade: "A+"
    },
    {
      id: "CERT002",
      name: "Ayesha Khan",
      course: "Web Development",
      issueDate: "2025-06-10",
      expiryDate: "2026-06-10",
      status: "Active",
      grade: "A"
    },
    {
      id: "CERT003",
      name: "Bilal Ahmed",
      course: "Data Science",
      issueDate: "2025-05-20",
      expiryDate: "2026-05-20",
      status: "Active",
      grade: "A+"
    },
    {
      id: "CERT004",
      name: "Sara Ali",
      course: "Machine Learning",
      issueDate: "2025-05-15",
      expiryDate: "2026-05-15",
      status: "Expired",
      grade: "B+"
    }
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active':
        return 'from-green-500 to-emerald-600';
      case 'Expired':
        return 'from-red-500 to-pink-600';
      case 'Pending':
        return 'from-yellow-500 to-orange-600';
      default:
        return 'from-gray-500 to-gray-600';
    }
  };

  const getGradeColor = (grade) => {
    if (grade.includes('A+') || grade.includes('A')) {
      return 'from-green-500 to-emerald-600';
    } else if (grade.includes('B')) {
      return 'from-yellow-500 to-orange-600';
    } else {
      return 'from-red-500 to-pink-600';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 p-4 sm:p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
            View Certificates
          </h1>
          <p className="text-blue-100 text-lg">Browse and manage all issued certificates</p>
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-white/10 backdrop-blur-lg p-4 rounded-2xl border border-white/20 shadow-xl mb-6">
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <div className="flex-1 group">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search certificates by name, course, or ID..."
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent text-white placeholder-blue-200/70 transition-all duration-300 group-hover:bg-white/20"
                />
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-500/20 to-teal-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            </div>
            <select className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent text-white transition-all duration-300 cursor-pointer">
              <option value="" className="bg-gray-800 text-white">All Status</option>
              <option value="active" className="bg-gray-800 text-white">Active</option>
              <option value="expired" className="bg-gray-800 text-white">Expired</option>
              <option value="pending" className="bg-gray-800 text-white">Pending</option>
            </select>
          </div>
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert) => (
            <div key={cert.id} className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 p-6">
              {/* Certificate Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <span className={`bg-gradient-to-r ${getStatusColor(cert.status)} text-white px-3 py-1 rounded-full text-xs font-medium`}>
                  {cert.status}
                </span>
              </div>

              {/* Certificate Info */}
              <div className="space-y-3 mb-4">
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">{cert.name}</h3>
                  <p className="text-blue-200 text-sm">{cert.course}</p>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-blue-200">ID:</span>
                    <span className="text-white font-mono">{cert.id}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-blue-200">Issue Date:</span>
                    <span className="text-white">{cert.issueDate}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-blue-200">Expiry Date:</span>
                    <span className="text-white">{cert.expiryDate}</span>
                  </div>
                </div>
              </div>

              {/* Grade Badge */}
              <div className="flex items-center justify-between">
                <span className="text-blue-200 text-sm">Grade:</span>
                <span className={`bg-gradient-to-r ${getGradeColor(cert.grade)} text-white px-3 py-1 rounded-full text-sm font-bold`}>
                  {cert.grade}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 mt-4">
                <button className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-4 py-2 rounded-xl font-medium text-sm shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]">
                  View
                </button>
                <button className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-4 py-2 rounded-xl font-medium text-sm shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]">
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Stats */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="bg-white/10 backdrop-blur-lg p-4 rounded-2xl border border-white/20 text-center">
            <div className="text-2xl font-bold text-white">{certificates.length}</div>
            <div className="text-blue-200 text-sm">Total</div>
          </div>
          <div className="bg-white/10 backdrop-blur-lg p-4 rounded-2xl border border-white/20 text-center">
            <div className="text-2xl font-bold text-white">
              {certificates.filter(cert => cert.status === 'Active').length}
            </div>
            <div className="text-blue-200 text-sm">Active</div>
          </div>
          <div className="bg-white/10 backdrop-blur-lg p-4 rounded-2xl border border-white/20 text-center">
            <div className="text-2xl font-bold text-white">
              {certificates.filter(cert => cert.status === 'Expired').length}
            </div>
            <div className="text-blue-200 text-sm">Expired</div>
          </div>
          <div className="bg-white/10 backdrop-blur-lg p-4 rounded-2xl border border-white/20 text-center">
            <div className="text-2xl font-bold text-white">
              {certificates.filter(cert => cert.grade.includes('A')).length}
            </div>
            <div className="text-blue-200 text-sm">A Grades</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewCertificate;

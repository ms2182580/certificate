import React, { useState } from "react";

const expiredCerts = [
  {
    id: 1,
    commonName: "expired.device.tech.com",
    organization: "Tech Labs",
    issuedTo: "Ali Khan",
    issuedOn: "2022-01-10",
    expiryDate: "2023-01-10",
    type: "Self-Signed",
    status: "Expired",
    daysExpired: 730
  },
  {
    id: 2,
    commonName: "secure.webapp.org",
    organization: "SecureWeb Org",
    issuedTo: "Sara Malik",
    issuedOn: "2024-06-01",
    expiryDate: "2025-06-01",
    type: "CA-Signed",
    status: "Expired",
    daysExpired: 45
  },
  {
    id: 3,
    commonName: "api.oldservice.net",
    organization: "OldService Inc.",
    issuedTo: "Ahmed Hassan",
    issuedOn: "2023-03-15",
    expiryDate: "2024-03-15",
    type: "CA-Signed",
    status: "Expired",
    daysExpired: 450
  },
  {
    id: 4,
    commonName: "legacy.system.com",
    organization: "Legacy Systems",
    issuedTo: "Fatima Zahra",
    issuedOn: "2022-08-20",
    expiryDate: "2023-08-20",
    type: "Self-Signed",
    status: "Expired",
    daysExpired: 600
  }
];

const ExpiryCertificates = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [sortBy, setSortBy] = useState("daysExpired");

  const filteredCerts = expiredCerts.filter(cert => {
    const matchesSearch = cert.commonName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cert.organization.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cert.issuedTo.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || cert.type === filterType;
    return matchesSearch && matchesType;
  });

  const sortedCerts = [...filteredCerts].sort((a, b) => {
    switch (sortBy) {
      case "daysExpired":
        return b.daysExpired - a.daysExpired;
      case "expiryDate":
        return new Date(b.expiryDate) - new Date(a.expiryDate);
      case "organization":
        return a.organization.localeCompare(b.organization);
      default:
        return 0;
    }
  });

  const getTypeColor = (type) => {
    switch (type) {
      case 'CA-Signed':
        return 'from-blue-500 to-cyan-600';
      case 'Self-Signed':
        return 'from-purple-500 to-indigo-600';
      default:
        return 'from-gray-500 to-gray-600';
    }
  };

  const getExpirySeverity = (daysExpired) => {
    if (daysExpired <= 30) return { color: 'from-orange-500 to-red-600', text: 'Recently Expired', priority: 'High' };
    if (daysExpired <= 90) return { color: 'from-red-500 to-pink-600', text: 'Expired', priority: 'Medium' };
    return { color: 'from-gray-500 to-gray-600', text: 'Long Expired', priority: 'Low' };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-r from-red-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
            Expired Certificates
          </h1>
          <p className="text-blue-100 text-lg">Monitor and manage expired SSL certificates</p>
        </div>

        {/* Search, Filter, and Sort Bar */}
        <div className="bg-white/10 backdrop-blur-lg p-4 rounded-2xl border border-white/20 shadow-xl mb-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            <div className="flex-1 group">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search certificates by domain, organization, or issued to..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent text-white placeholder-blue-200/70 transition-all duration-300 group-hover:bg-white/20"
                />
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-red-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            </div>
            <select 
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent text-white transition-all duration-300 cursor-pointer"
            >
              <option value="all" className="bg-gray-800 text-white">All Types</option>
              <option value="CA-Signed" className="bg-gray-800 text-white">CA-Signed</option>
              <option value="Self-Signed" className="bg-gray-800 text-white">Self-Signed</option>
            </select>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent text-white transition-all duration-300 cursor-pointer"
            >
              <option value="daysExpired" className="bg-gray-800 text-white">Sort by Days Expired</option>
              <option value="expiryDate" className="bg-gray-800 text-white">Sort by Expiry Date</option>
              <option value="organization" className="bg-gray-800 text-white">Sort by Organization</option>
            </select>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
          <div className="bg-white/10 backdrop-blur-lg p-4 rounded-2xl border border-white/20 text-center">
            <div className="text-2xl font-bold text-white">{expiredCerts.length}</div>
            <div className="text-blue-200 text-sm">Total Expired</div>
          </div>
          <div className="bg-white/10 backdrop-blur-lg p-4 rounded-2xl border border-white/20 text-center">
            <div className="text-2xl font-bold text-white">
              {expiredCerts.filter(cert => cert.type === 'CA-Signed').length}
            </div>
            <div className="text-blue-200 text-sm">CA-Signed</div>
          </div>
          <div className="bg-white/10 backdrop-blur-lg p-4 rounded-2xl border border-white/20 text-center">
            <div className="text-2xl font-bold text-white">
              {expiredCerts.filter(cert => cert.type === 'Self-Signed').length}
            </div>
            <div className="text-blue-200 text-sm">Self-Signed</div>
          </div>
          <div className="bg-white/10 backdrop-blur-lg p-4 rounded-2xl border border-white/20 text-center">
            <div className="text-2xl font-bold text-white">
              {expiredCerts.filter(cert => cert.daysExpired <= 30).length}
            </div>
            <div className="text-blue-200 text-sm">Recently Expired</div>
          </div>
        </div>

        {/* Certificates Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sortedCerts.map((cert) => {
            const expirySeverity = getExpirySeverity(cert.daysExpired);
            
            return (
              <div key={cert.id} className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 p-6">
                {/* Certificate Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                  </div>
                  <span className={`bg-gradient-to-r ${getTypeColor(cert.type)} text-white px-3 py-1 rounded-full text-xs font-medium`}>
                    {cert.type}
                  </span>
                </div>

                {/* Domain Name */}
                <h3 className="text-lg font-bold text-white mb-2 font-mono">{cert.commonName}</h3>
                
                {/* Certificate Info */}
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-blue-200">Organization:</span>
                    <span className="text-white font-medium">{cert.organization}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-blue-200">Issued To:</span>
                    <span className="text-white font-medium">{cert.issuedTo}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-blue-200">Issued On:</span>
                    <span className="text-white">{cert.issuedOn}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-blue-200">Expiry Date:</span>
                    <span className="text-white">{cert.expiryDate}</span>
                  </div>
                </div>

                {/* Expiry Status */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-blue-200 text-sm">Status:</span>
                    <span className={`bg-gradient-to-r ${expirySeverity.color} text-white px-3 py-1 rounded-full text-xs font-medium`}>
                      {expirySeverity.text}
                    </span>
                  </div>
                  <div className="text-center mb-2">
                    <span className="text-red-300 text-sm font-medium">
                      {cert.daysExpired} days expired
                    </span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-1000 ease-out ${expirySeverity.color}`}
                      style={{ width: `${Math.min(100, (cert.daysExpired / 1000) * 100)}%` }}
                    ></div>
                  </div>
                  <div className="text-center text-xs text-blue-200 mt-1">
                    Priority: {expirySeverity.priority}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <button className="flex-1 bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white px-4 py-2 rounded-xl font-medium text-sm shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]">
                    Renew Now
                  </button>
                  <button className="flex-1 bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white px-4 py-2 rounded-xl font-medium text-sm shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]">
                    Archive
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* No Results Message */}
        {sortedCerts.length === 0 && (
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-blue-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <p className="text-blue-200 text-lg">No expired certificates found</p>
            <p className="text-blue-100 text-sm">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExpiryCertificates;

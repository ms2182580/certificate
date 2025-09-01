import React, { useState } from "react";

const activeCerts = [
  {
    id: 1,
    commonName: "device.speedtechlights.com",
    organization: "SpeedTech Lights",
    issuedTo: "Fahad Mehmid",
    issuedOn: "2025-07-24",
    expiryDate: "2026-07-24",
    type: "CA-Signed",
    status: "Active",
  },
  {
    id: 2,
    commonName: "iot.device.local",
    organization: "IoT Devices Inc.",
    issuedTo: "Hassan Raza",
    issuedOn: "2025-02-14",
    expiryDate: "2026-02-14",
    type: "CA-Signed",
    status: "Active",
  },
  {
    id: 3,
    commonName: "api.securebank.com",
    organization: "SecureBank Ltd.",
    issuedTo: "Ahmed Khan",
    issuedOn: "2025-06-15",
    expiryDate: "2026-06-15",
    type: "Self-Signed",
    status: "Active",
  },
  {
    id: 4,
    commonName: "cloud.storage.net",
    organization: "CloudStorage Solutions",
    issuedTo: "Fatima Ali",
    issuedOn: "2025-05-20",
    expiryDate: "2026-05-20",
    type: "CA-Signed",
    status: "Active",
  },
];

const ActiveCertificates = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");

  const filteredCerts = activeCerts.filter(cert => {
    const matchesSearch = cert.commonName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cert.organization.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cert.issuedTo.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || cert.type === filterType;
    return matchesSearch && matchesType;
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

  const getDaysUntilExpiry = (expiryDate) => {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffTime = expiry - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getExpiryStatus = (days) => {
    if (days <= 30) return { color: 'from-red-500 to-pink-600', text: 'Expiring Soon' };
    if (days <= 90) return { color: 'from-yellow-500 to-orange-600', text: 'Expires in 3 months' };
    return { color: 'from-green-500 to-emerald-600', text: 'Valid' };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
            Active Certificates
          </h1>
          <p className="text-blue-100 text-lg">Monitor and manage all active SSL certificates</p>
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-white/10 backdrop-blur-lg p-4 rounded-2xl border border-white/20 shadow-xl mb-6">
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <div className="flex-1 group">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search certificates by domain, organization, or issued to..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent text-white placeholder-blue-200/70 transition-all duration-300 group-hover:bg-white/20"
                />
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-green-500/20 to-emerald-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            </div>
            <select 
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent text-white transition-all duration-300 cursor-pointer"
            >
              <option value="all" className="bg-gray-800 text-white">All Types</option>
              <option value="CA-Signed" className="bg-gray-800 text-white">CA-Signed</option>
              <option value="Self-Signed" className="bg-gray-800 text-white">Self-Signed</option>
            </select>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
          <div className="bg-white/10 backdrop-blur-lg p-4 rounded-2xl border border-white/20 text-center">
            <div className="text-2xl font-bold text-white">{activeCerts.length}</div>
            <div className="text-blue-200 text-sm">Total Active</div>
          </div>
          <div className="bg-white/10 backdrop-blur-lg p-4 rounded-2xl border border-white/20 text-center">
            <div className="text-2xl font-bold text-white">
              {activeCerts.filter(cert => cert.type === 'CA-Signed').length}
            </div>
            <div className="text-blue-200 text-sm">CA-Signed</div>
          </div>
          <div className="bg-white/10 backdrop-blur-lg p-4 rounded-2xl border border-white/20 text-center">
            <div className="text-2xl font-bold text-white">
              {activeCerts.filter(cert => cert.type === 'Self-Signed').length}
            </div>
            <div className="text-blue-200 text-sm">Self-Signed</div>
          </div>
          <div className="bg-white/10 backdrop-blur-lg p-4 rounded-2xl border border-white/20 text-center">
            <div className="text-2xl font-bold text-white">
              {activeCerts.filter(cert => getDaysUntilExpiry(cert.expiryDate) <= 90).length}
            </div>
            <div className="text-blue-200 text-sm">Expiring Soon</div>
          </div>
        </div>

        {/* Certificates Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredCerts.map((cert) => {
            const daysUntilExpiry = getDaysUntilExpiry(cert.expiryDate);
            const expiryStatus = getExpiryStatus(daysUntilExpiry);
            
            return (
              <div key={cert.id} className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 p-6">
                {/* Certificate Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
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
                    <span className={`bg-gradient-to-r ${expiryStatus.color} text-white px-3 py-1 rounded-full text-xs font-medium`}>
                      {expiryStatus.text}
                    </span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-1000 ease-out ${expiryStatus.color.includes('green') ? 'bg-gradient-to-r from-green-500 to-emerald-600' : expiryStatus.color.includes('yellow') ? 'bg-gradient-to-r from-yellow-500 to-orange-600' : 'bg-gradient-to-r from-red-500 to-pink-600'}`}
                      style={{ width: `${Math.min(100, Math.max(0, (daysUntilExpiry / 365) * 100))}%` }}
                    ></div>
                  </div>
                  <div className="text-right text-xs text-blue-200 mt-1">
                    {daysUntilExpiry > 0 ? `${daysUntilExpiry} days remaining` : 'Expired'}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <button className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-4 py-2 rounded-xl font-medium text-sm shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]">
                    View Details
                  </button>
                  <button className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-4 py-2 rounded-xl font-medium text-sm shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]">
                    Renew
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* No Results Message */}
        {filteredCerts.length === 0 && (
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-blue-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <p className="text-blue-200 text-lg">No certificates found</p>
            <p className="text-blue-100 text-sm">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ActiveCertificates;

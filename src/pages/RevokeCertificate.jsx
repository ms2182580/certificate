import React, { useState } from "react";

const RevokeCertificate = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [certificate, setCertificate] = useState(null);
  const [revoked, setRevoked] = useState(false);

  // Dummy certificate data (you can replace this with API calls)
  const mockCertificate = {
    id: "CERT12345",
    name: "Falak Mushtaque",
    cnic: "12345-6789012-3",
    course: "Blockchain Security",
    issueDate: "2025-06-10",
  };

  const handleSearch = (e) => {
    e.preventDefault();
    // Simulated search by ID or CNIC
    if (
      searchTerm === mockCertificate.id ||
      searchTerm === mockCertificate.cnic
    ) {
      setCertificate(mockCertificate);
    } else {
      setCertificate(null);
      alert("Certificate not found.");
    }
  };

  const handleRevoke = () => {
    // Simulate revoke logic
    setRevoked(true);
    setCertificate(null);
    setSearchTerm("");

    setTimeout(() => setRevoked(false), 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 p-4 sm:p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-r from-red-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
            Revoke Certificate
          </h1>
          <p className="text-blue-100 text-lg">Search and revoke certificates by ID or CNIC</p>
        </div>

        {/* Form Container */}
        <div className="bg-white/10 backdrop-blur-lg p-6 sm:p-8 rounded-2xl border border-white/20 shadow-2xl">
          {revoked && (
            <div className="bg-red-500/20 border border-red-500/30 text-red-300 p-4 rounded-xl mb-6 flex items-center gap-3">
              <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              Certificate revoked successfully!
            </div>
          )}

          <form onSubmit={handleSearch} className="mb-6">
            <label className="block text-blue-100 font-medium mb-3 text-sm sm:text-base">
              Search by Certificate ID or CNIC
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 group">
                <div className="relative">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent text-white placeholder-blue-200/70 transition-all duration-300 group-hover:bg-white/20"
                    placeholder="Enter Certificate ID or CNIC"
                  />
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-red-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
              </div>
              <button
                type="submit"
                className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap"
              >
                Search
              </button>
            </div>
          </form>

          {certificate && (
            <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20 shadow-xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white">Certificate Found:</h3>
              </div>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                  <span className="text-blue-200 font-medium min-w-[80px]">Name:</span>
                  <span className="text-white">{certificate.name}</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                  <span className="text-blue-200 font-medium min-w-[80px]">CNIC:</span>
                  <span className="text-white">{certificate.cnic}</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                  <span className="text-blue-200 font-medium min-w-[80px]">Course:</span>
                  <span className="text-white">{certificate.course}</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                  <span className="text-blue-200 font-medium min-w-[80px]">Issue Date:</span>
                  <span className="text-white">{certificate.issueDate}</span>
                </div>
              </div>

              <button
                onClick={handleRevoke}
                className="w-full bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
              >
                Revoke Certificate
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RevokeCertificate;

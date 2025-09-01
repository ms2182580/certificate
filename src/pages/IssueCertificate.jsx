// src/components/pages/IssueCertificate.jsx
import React, { useState } from "react";

const IssueCertificate = () => {
  const [formData, setFormData] = useState({
    commonName: "",
    organization: "",
    organizationalUnit: "",
    country: "",
    state: "",
    locality: "",
    email: "",
    certificateType: "self-signed",
    keyAlgorithm: "RSA",
    keySize: "2048",
    validityDays: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitting certificate data:", formData);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 p-4 sm:p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
            Issue New Certificate
          </h1>
          <p className="text-blue-100 text-lg">Create and submit your certificate request</p>
        </div>

        {/* Form Container */}
        <div className="bg-white/10 backdrop-blur-lg p-6 sm:p-8 rounded-2xl border border-white/20 shadow-2xl">
          {submitted && (
            <div className="bg-green-500/20 border border-green-500/30 text-green-300 p-4 rounded-xl mb-6 flex items-center gap-3">
              <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              Certificate request submitted successfully!
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Row 1 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="group">
                <label className="block text-blue-100 font-medium mb-2 text-sm sm:text-base">
                  Common Name (CN)*
                </label>
                <div className="relative">
                  <input
                    type="text"
                    name="commonName"
                    required
                    value={formData.commonName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent text-white placeholder-blue-200/70 transition-all duration-300 group-hover:bg-white/20"
                    placeholder="example.com"
                  />
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-green-500/20 to-emerald-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
              </div>
              <div className="group">
                <label className="block text-blue-100 font-medium mb-2 text-sm sm:text-base">
                  Organization (O)*
                </label>
                <div className="relative">
                  <input
                    type="text"
                    name="organization"
                    required
                    value={formData.organization}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent text-white placeholder-blue-200/70 transition-all duration-300 group-hover:bg-white/20"
                    placeholder="My Company"
                  />
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-green-500/20 to-emerald-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
              </div>
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="group">
                <label className="block text-blue-100 font-medium mb-2 text-sm sm:text-base">
                  Organizational Unit (OU)
                </label>
                <div className="relative">
                  <input
                    type="text"
                    name="organizationalUnit"
                    value={formData.organizationalUnit}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent text-white placeholder-blue-200/70 transition-all duration-300 group-hover:bg-white/20"
                    placeholder="IT Dept."
                  />
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-green-500/20 to-emerald-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
              </div>
              <div className="group">
                <label className="block text-blue-100 font-medium mb-2 text-sm sm:text-base">
                  Country (C)*
                </label>
                <div className="relative">
                  <select
                    name="country"
                    required
                    value={formData.country}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent text-white transition-all duration-300 group-hover:bg-white/20 appearance-none cursor-pointer"
                  >
                    <option value="" className="bg-gray-800 text-white">Select Country</option>
                    <option value="PK" className="bg-gray-800 text-white">Pakistan</option>
                    <option value="US" className="bg-gray-800 text-white">United States</option>
                    <option value="IN" className="bg-gray-800 text-white">India</option>
                    <option value="DE" className="bg-gray-800 text-white">Germany</option>
                    <option value="UK" className="bg-gray-800 text-white">United Kingdom</option>
                  </select>
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-green-500/20 to-emerald-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                    <svg className="w-4 h-4 text-blue-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Row 3 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="group">
                <label className="block text-blue-100 font-medium mb-2 text-sm sm:text-base">
                  State/Province (ST)
                </label>
                <div className="relative">
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent text-white placeholder-blue-200/70 transition-all duration-300 group-hover:bg-white/20"
                    placeholder="Punjab"
                  />
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-green-500/20 to-emerald-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
              </div>
              <div className="group">
                <label className="block text-blue-100 font-medium mb-2 text-sm sm:text-base">
                  Locality (L)
                </label>
                <div className="relative">
                  <input
                    type="text"
                    name="locality"
                    value={formData.locality}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent text-white placeholder-blue-200/70 transition-all duration-300 group-hover:bg-white/20"
                    placeholder="Lahore"
                  />
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-green-500/20 to-emerald-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
              </div>
            </div>

            {/* Row 4 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="group">
                <label className="block text-blue-100 font-medium mb-2 text-sm sm:text-base">
                  Email Address*
                </label>
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent text-white placeholder-blue-200/70 transition-all duration-300 group-hover:bg-white/20"
                    placeholder="you@example.com"
                  />
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-green-500/20 to-emerald-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
              </div>
              <div className="group">
                <label className="block text-blue-100 font-medium mb-2 text-sm sm:text-base">
                  Certificate Type*
                </label>
                <div className="relative">
                  <select
                    name="certificateType"
                    required
                    value={formData.certificateType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent text-white transition-all duration-300 group-hover:bg-white/20 appearance-none cursor-pointer"
                  >
                    <option value="self-signed" className="bg-gray-800 text-white">Self-Signed</option>
                    <option value="ca-signed" className="bg-gray-800 text-white">CA-Signed</option>
                  </select>
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-green-500/20 to-emerald-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                    <svg className="w-4 h-4 text-blue-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Row 5 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="group">
                <label className="block text-blue-100 font-medium mb-2 text-sm sm:text-base">
                  Key Algorithm
                </label>
                <div className="relative">
                  <select
                    name="keyAlgorithm"
                    value={formData.keyAlgorithm}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent text-white transition-all duration-300 group-hover:bg-white/20 appearance-none cursor-pointer"
                  >
                    <option value="RSA" className="bg-gray-800 text-white">RSA</option>
                    <option value="ECDSA" className="bg-gray-800 text-white">ECDSA</option>
                  </select>
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-green-500/20 to-emerald-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                    <svg className="w-4 h-4 text-blue-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="group">
                <label className="block text-blue-100 font-medium mb-2 text-sm sm:text-base">
                  Key Size
                </label>
                <div className="relative">
                  <select
                    name="keySize"
                    value={formData.keySize}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent text-white transition-all duration-300 group-hover:bg-white/20 appearance-none cursor-pointer"
                  >
                    <option value="2048" className="bg-gray-800 text-white">2048</option>
                    <option value="4096" className="bg-gray-800 text-white">4096</option>
                  </select>
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-green-500/20 to-emerald-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                    <svg className="w-4 h-4 text-blue-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="group">
                <label className="block text-blue-100 font-medium mb-2 text-sm sm:text-base">
                  Validity Period (days)*
                </label>
                <div className="relative">
                  <input
                    type="number"
                    name="validityDays"
                    required
                    value={formData.validityDays}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent text-white placeholder-blue-200/70 transition-all duration-300 group-hover:bg-white/20"
                    placeholder="365"
                  />
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-green-500/20 to-emerald-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] text-lg"
              >
                Submit Certificate Request
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default IssueCertificate;

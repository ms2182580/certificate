import React, { useState } from "react";

const Progress = () => {
  // Sample data; replace or extend with real data as needed
  const [items] = useState([
    { id: 1, name: "Falak Mushtaque", course: "Blockchain Security", progress: 75 },
    { id: 2, name: "Ayesha Khan", course: "Web Development", progress: 40 },
    { id: 3, name: "Bilal Ahmed", course: "Data Science", progress: 90 },
    { id: 4, name: "Sara Ali", course: "Machine Learning", progress: 55 },
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 p-4 sm:p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
            Progress Tracking
          </h1>
          <p className="text-blue-100 text-lg">Monitor student progress across all courses</p>
        </div>

        {/* Progress Cards */}
        <div className="space-y-4 sm:space-y-6">
          {items.map((item) => (
            <div key={item.id} className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-3">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-lg">
                      {item.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-lg">{item.name}</h3>
                    <p className="text-blue-200 text-sm">{item.course}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-white">{item.progress}%</div>
                  <div className="text-blue-200 text-sm">Completed</div>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-blue-200">Progress</span>
                  <span className="text-white font-medium">{item.progress}%</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
                  <div
                    className={`h-3 rounded-full transition-all duration-1000 ease-out ${
                      item.progress >= 80 
                        ? 'bg-gradient-to-r from-green-500 to-emerald-600' 
                        : item.progress >= 60 
                        ? 'bg-gradient-to-r from-yellow-500 to-orange-600'
                        : 'bg-gradient-to-r from-red-500 to-pink-600'
                    }`}
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-blue-200">
                  <span>0%</span>
                  <span>100%</span>
                </div>
              </div>

              {/* Progress Status */}
              <div className="mt-4 flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${
                  item.progress >= 80 
                    ? 'bg-green-500' 
                    : item.progress >= 60 
                    ? 'bg-yellow-500'
                    : 'bg-red-500'
                }`}></div>
                <span className={`text-sm font-medium ${
                  item.progress >= 80 
                    ? 'text-green-300' 
                    : item.progress >= 60 
                    ? 'text-yellow-300'
                    : 'text-red-300'
                }`}>
                  {item.progress >= 80 
                    ? 'Excellent Progress' 
                    : item.progress >= 60 
                    ? 'Good Progress'
                    : 'Needs Attention'
                  }
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Stats */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur-lg p-4 rounded-2xl border border-white/20 text-center">
            <div className="text-2xl font-bold text-white">
              {items.filter(item => item.progress >= 80).length}
            </div>
            <div className="text-blue-200 text-sm">Excellent</div>
          </div>
          <div className="bg-white/10 backdrop-blur-lg p-4 rounded-2xl border border-white/20 text-center">
            <div className="text-2xl font-bold text-white">
              {items.filter(item => item.progress >= 60 && item.progress < 80).length}
            </div>
            <div className="text-blue-200 text-sm">Good</div>
          </div>
          <div className="bg-white/10 backdrop-blur-lg p-4 rounded-2xl border border-white/20 text-center">
            <div className="text-2xl font-bold text-white">
              {items.filter(item => item.progress < 60).length}
            </div>
            <div className="text-blue-200 text-sm">Needs Help</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Progress;

import React from 'react';
import { Upload, User, History } from 'lucide-react';

const Dashboard = ({ onUpload, onHistory, onProfile }) => {
  const user = { 
    name: 'Dr. Sarah Ahmed', 
    email: 'sarah@dental.com', 
    clinic: 'City Dental Clinic' 
  };
  
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-800">Dental X-ray Analysis</h1>
          <button
            onClick={onProfile}
            className="flex items-center gap-2 px-3 sm:px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition"
          >
            <User className="w-5 h-5" />
            <span className="hidden sm:inline">{user.name}</span>
            <span className="sm:hidden">{user.name.split(' ')[1]}</span>
          </button>
        </div>
      </nav>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12">
        <div className="mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">Welcome, {user.name}</h2>
          <p className="text-gray-600">{user.clinic}</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="bg-white p-4 sm:p-6 rounded-lg shadow">
            <div className="text-2xl sm:text-3xl font-bold text-blue-600 mb-2">24</div>
            <div className="text-sm sm:text-base text-gray-600">Total Cases Analyzed</div>
          </div>
          <div className="bg-white p-4 sm:p-6 rounded-lg shadow">
            <div className="text-2xl sm:text-3xl font-bold text-green-600 mb-2">3</div>
            <div className="text-sm sm:text-base text-gray-600">Cases This Week</div>
          </div>
          <div className="bg-white p-4 sm:p-6 rounded-lg shadow">
            <div className="text-2xl sm:text-3xl font-bold text-purple-600 mb-2">89%</div>
            <div className="text-sm sm:text-base text-gray-600">Average Confidence</div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <button
            onClick={onUpload}
            className="bg-blue-600 text-white p-6 sm:p-8 rounded-lg shadow-lg hover:bg-blue-700 transition flex flex-col items-center justify-center gap-3 sm:gap-4"
          >
            <Upload className="w-12 h-12 sm:w-16 sm:h-16" />
            <div>
              <div className="text-xl sm:text-2xl font-bold mb-1 sm:mb-2">Upload New X-ray</div>
              <div className="text-sm sm:text-base text-blue-100">Analyze a new dental radiograph</div>
            </div>
          </button>
          
          <button
            onClick={onHistory}
            className="bg-white border-2 border-gray-300 p-6 sm:p-8 rounded-lg shadow hover:border-blue-500 hover:shadow-lg transition flex flex-col items-center justify-center gap-3 sm:gap-4"
          >
            <History className="w-12 h-12 sm:w-16 sm:h-16 text-gray-700" />
            <div>
              <div className="text-xl sm:text-2xl font-bold text-gray-800 mb-1 sm:mb-2">View Case History</div>
              <div className="text-sm sm:text-base text-gray-600">Review past analyses</div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
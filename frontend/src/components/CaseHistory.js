import React from 'react';
import { ArrowLeft } from 'lucide-react';

const CaseHistory = ({ onBack, onViewCase }) => {
  const cases = [
    { id: 1, date: '2024-12-28', findings: 3, thumbnail: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect fill="%23ddd" width="100" height="100"/%3E%3Ctext x="50" y="50" text-anchor="middle" dy=".3em" font-size="14" fill="%23666"%3EX-ray 1%3C/text%3E%3C/svg%3E' },
    { id: 2, date: '2024-12-25', findings: 2, thumbnail: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect fill="%23ddd" width="100" height="100"/%3E%3Ctext x="50" y="50" text-anchor="middle" dy=".3em" font-size="14" fill="%23666"%3EX-ray 2%3C/text%3E%3C/svg%3E' },
    { id: 3, date: '2024-12-20', findings: 4, thumbnail: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect fill="%23ddd" width="100" height="100"/%3E%3Ctext x="50" y="50" text-anchor="middle" dy=".3em" font-size="14" fill="%23666"%3EX-ray 3%3C/text%3E%3C/svg%3E' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg transition">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-800">Case History</h1>
        </div>
      </nav>
      
      <div className="max-w-7xl mx-auto px-4 py-6 sm:py-12">
        {/* Mobile Card View */}
        <div className="block sm:hidden space-y-4">
          {cases.map((case_) => (
            <div key={case_.id} className="bg-white rounded-lg shadow p-4">
              <div className="flex gap-4">
                <img src={case_.thumbnail} alt="Thumbnail" className="w-20 h-20 rounded" />
                <div className="flex-1">
                  <div className="text-sm text-gray-600 mb-1">{case_.date}</div>
                  <div className="text-gray-700 mb-2">{case_.findings} findings</div>
                  <button
                    onClick={() => onViewCase(case_.id)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm w-full"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table View */}
        <div className="hidden sm:block bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Thumbnail</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Date</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Findings</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {cases.map((case_) => (
                  <tr key={case_.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <img src={case_.thumbnail} alt="Thumbnail" className="w-16 h-16 rounded" />
                    </td>
                    <td className="px-6 py-4 text-gray-700">{case_.date}</td>
                    <td className="px-6 py-4 text-gray-700">{case_.findings} findings</td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => onViewCase(case_.id)}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm"
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseHistory;
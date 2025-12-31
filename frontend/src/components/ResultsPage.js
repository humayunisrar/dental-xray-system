import React, { useState } from 'react';
import { ArrowLeft, ZoomIn, ZoomOut, Maximize2, AlertCircle, CheckCircle, FileText } from 'lucide-react';

const ResultsPage = ({ originalImage, onBack, onUploadAnother }) => {
  const [viewMode, setViewMode] = useState('annotated');
  const [zoom, setZoom] = useState(1);
  
  const findings = [
    { id: 1, name: 'Caries', location: 'Lower Left Molar', confidence: 92 },
    { id: 2, name: 'Missing Tooth', location: 'Upper Right Premolar', confidence: 98 },
    { id: 3, name: 'Crown', location: 'Upper Left Canine', confidence: 95 }
  ];
  
  const suggestions = [
    'Possible caries detected in lower left molar; clinical verification recommended',
    'Missing tooth identified in upper right premolar; review patient history',
    'Crown detected in upper left canine; no action suggested'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-4">
            <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg transition">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-lg sm:text-2xl font-bold text-gray-800">Analysis Results</h1>
          </div>
          <button
            onClick={onUploadAnother}
            className="px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm sm:text-base"
          >
            <span className="hidden sm:inline">Upload Another</span>
            <span className="sm:hidden">Upload</span>
          </button>
        </div>
      </nav>
      
      <div className="max-w-7xl mx-auto px-4 py-4 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Image Viewer */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-lg p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
              <div className="flex gap-2">
                <button
                  onClick={() => setViewMode('original')}
                  className={`px-3 sm:px-4 py-2 rounded-lg transition text-sm sm:text-base ${
                    viewMode === 'original' ? 'bg-blue-600 text-white' : 'bg-gray-100'
                  }`}
                >
                  Original
                </button>
                <button
                  onClick={() => setViewMode('annotated')}
                  className={`px-3 sm:px-4 py-2 rounded-lg transition text-sm sm:text-base ${
                    viewMode === 'annotated' ? 'bg-blue-600 text-white' : 'bg-gray-100'
                  }`}
                >
                  Annotated
                </button>
              </div>
              
              <div className="flex gap-2">
                <button
                  onClick={() => setZoom(Math.max(0.5, zoom - 0.25))}
                  className="p-2 hover:bg-gray-100 rounded-lg transition"
                >
                  <ZoomOut className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
                <button
                  onClick={() => setZoom(Math.min(3, zoom + 0.25))}
                  className="p-2 hover:bg-gray-100 rounded-lg transition"
                >
                  <ZoomIn className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                  <Maximize2 className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
            </div>
            
            <div className="overflow-auto border rounded-lg bg-gray-100" style={{ maxHeight: '400px', height: '400px' }}>
              <img
                src={originalImage}
                alt={viewMode === 'original' ? 'Original X-ray' : 'Annotated X-ray'}
                style={{ transform: `scale(${zoom})`, transformOrigin: 'top left' }}
                className="transition-transform w-full"
              />
            </div>
          </div>
          
          {/* Findings Panel */}
          <div className="space-y-4 sm:space-y-6">
            <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6">
              <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 sm:w-6 sm:h-6" />
                Detected Findings
              </h2>
              
              <div className="space-y-3">
                {findings.map((finding) => (
                  <div key={finding.id} className="border rounded-lg p-3 sm:p-4 hover:shadow transition">
                    <div className="flex items-start justify-between mb-2">
                      <div className="font-semibold text-gray-800 text-sm sm:text-base">{finding.name}</div>
                      <div className="text-xs sm:text-sm font-medium text-blue-600">{finding.confidence}%</div>
                    </div>
                    <div className="text-xs sm:text-sm text-gray-600">{finding.location}</div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* AI Suggestions */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 sm:p-6">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2 text-sm sm:text-base">
                <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                Clinical Review Suggestions
              </h3>
              
              <ul className="space-y-2 sm:space-y-3">
                {suggestions.map((suggestion, idx) => (
                  <li key={idx} className="flex gap-2 text-xs sm:text-sm text-gray-700">
                    <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span>{suggestion}</span>
                  </li>
                ))}
              </ul>
              
              <div className="mt-4 pt-4 border-t border-blue-200 text-xs text-gray-600">
                <strong>Disclaimer:</strong> This system provides assistance only and does not replace clinical judgment.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;
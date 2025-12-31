import React, { useState, useRef } from 'react';
import { Upload, ArrowLeft } from 'lucide-react';

const UploadPage = ({ onBack, onAnalyze }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file && (file.type === 'image/jpeg' || file.type === 'image/png')) {
      if (file.size <= 10 * 1024 * 1024) {
        setSelectedFile(file);
        const reader = new FileReader();
        reader.onloadend = () => setPreview(reader.result);
        reader.readAsDataURL(file);
      } else {
        alert('File size must be less than 10MB');
      }
    } else {
      alert('Please select a JPG or PNG file');
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      onAnalyze(preview);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg transition">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-bold text-gray-800">Upload X-ray</h1>
        </div>
      </nav>
      
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-lg shadow-lg p-8">
          {!preview ? (
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-4 border-dashed border-gray-300 rounded-lg p-16 text-center cursor-pointer hover:border-blue-500 transition"
            >
              <Upload className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <p className="text-xl text-gray-700 mb-2">Click to upload or drag and drop</p>
              <p className="text-gray-500">JPG or PNG (Max 10MB)</p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png"
                onChange={handleFileSelect}
                className="hidden"
              />
            </div>
          ) : (
            <div>
              <div className="mb-6">
                <img src={preview} alt="Preview" className="max-h-96 mx-auto rounded-lg shadow" />
              </div>
              
              <div className="flex gap-4">
                <button
                  onClick={() => {
                    setSelectedFile(null);
                    setPreview(null);
                  }}
                  className="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                >
                  Choose Different Image
                </button>
                
                <button
                  onClick={handleAnalyze}
                  disabled={loading}
                  className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
                >
                  {loading ? 'Analyzing...' : 'Analyze X-ray'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {loading && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-xl font-medium">Processing X-ray...</p>
            <p className="text-gray-600 mt-2">AI model is analyzing the image</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default UploadPage;
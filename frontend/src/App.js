import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import UploadPage from './components/UploadPage';
import ResultsPage from './components/ResultsPage';
import CaseHistory from './components/CaseHistory';
import ProfilePage from './components/ProfilePage';

const App = () => {
  const [page, setPage] = useState('dashboard');
  const [analysisImage, setAnalysisImage] = useState(null);

  return (
    <div>
      {page === 'dashboard' && (
        <Dashboard
          onUpload={() => setPage('upload')}
          onHistory={() => setPage('history')}
          onProfile={() => setPage('profile')}
        />
      )}
      
      {page === 'upload' && (
        <UploadPage
          onBack={() => setPage('dashboard')}
          onAnalyze={(image) => {
            setAnalysisImage(image);
            setPage('results');
          }}
        />
      )}
      
      {page === 'results' && (
        <ResultsPage
          originalImage={analysisImage}
          onBack={() => setPage('dashboard')}
          onUploadAnother={() => setPage('upload')}
        />
      )}
      
      {page === 'history' && (
        <CaseHistory
          onBack={() => setPage('dashboard')}
          onViewCase={(id) => {
            setPage('results');
          }}
        />
      )}
      
      {page === 'profile' && (
        <ProfilePage onBack={() => setPage('dashboard')} />
      )}
    </div>
  );
};

export default App;
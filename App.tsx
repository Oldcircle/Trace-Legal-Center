import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import LegalLayout from './components/LegalLayout';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<LegalLayout />}>
          {/* Default to privacy policy */}
          <Route index element={<Navigate to="/privacy" replace />} />
          <Route path="privacy" element={<PrivacyPolicy />} />
          <Route path="terms" element={<TermsOfService />} />
          {/* Catch all redirect */}
          <Route path="*" element={<Navigate to="/privacy" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default App;
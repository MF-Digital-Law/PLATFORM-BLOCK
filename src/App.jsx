import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Toaster } from './components/ui/toaster';
import FileUploadPlatform from './components/FileUploadPlatform';
import LoginPage from './components/LoginPage';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const authStatus = localStorage.getItem('isAuthenticated');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLoginSuccess = () => {
    localStorage.setItem('isAuthenticated', 'true');
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    setIsAuthenticated(false);
  };

  return (
    <>
      <Helmet>
        <title>Plataforma Extraction Block</title>
        <meta name="description" content="Plataforma para envio de arquivos PDF e EML para automação n8n com download de resultados em Excel" />
      </Helmet>
      <div className="min-h-screen bg-gradient-to-br from-background via-card to-background">
        {isAuthenticated ? (
          <FileUploadPlatform onLogout={handleLogout} />
        ) : (
          <LoginPage onLoginSuccess={handleLoginSuccess} />
        )}
        <Toaster />
      </div>
    </>
  );
}

export default App;


import React from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { AppContextProvider, useAppContext } from './context/AppContext';
import Splash from './components/Splash';
import AuthPage from './components/AuthPage';
import HomePage from './components/HomePage';
import GuidesPage from './components/GuidesPage';
import FunZonePage from './components/FunZonePage';
import { Header, AIAssistant, EmergencySetupModal } from './components/SharedUI';
import { WalkthroughModal } from './components/WalkthroughModal';

const App: React.FC = () => {
  return (
    <AppContextProvider>
      <HashRouter>
        <Main />
      </HashRouter>
    </AppContextProvider>
  );
};

const Main: React.FC = () => {
  const { user, fontSize, language, isEmergencySetupOpen, isWalkthroughOpen, setIsWalkthroughOpen } = useAppContext();
  const [showSplash, setShowSplash] = React.useState(true);
  const location = useLocation();

  if (showSplash) {
    return <Splash onFinished={() => setShowSplash(false)} />;
  }
  
  const isAuthPage = location.pathname === '/login';

  return (
    <div className={`${fontSize} min-h-screen font-sans bg-transparent text-[#1F2937] relative overflow-x-hidden`} lang={language}>
      {/* Premium Glowing Atmospheric Ambient Glows */}
      <div className="premium-backdrop"></div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {user && <Header />}
        <main className={`flex-grow ${isAuthPage ? "" : "p-4 sm:p-6 md:p-8 lg:p-10"}`}>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
                <Route path="/login" element={user ? <Navigate to="/" /> : <AuthPage />} />
                <Route path="/" element={user ? <HomePage /> : <Navigate to="/login" />} />
                <Route path="/guides/:id" element={user ? <GuidesPage /> : <Navigate to="/login" />} />
                <Route path="/fun/:id" element={user ? <FunZonePage /> : <Navigate to="/login" />} />
                <Route path="/fun" element={user ? <FunZonePage /> : <Navigate to="/login" />} />
                <Route path="*" element={<Navigate to={user ? "/" : "/login"} />} />
            </Routes>
          </AnimatePresence>
        </main>
        {user && <AIAssistant />}
        <AnimatePresence>
          {isEmergencySetupOpen && <EmergencySetupModal />}
        </AnimatePresence>
        <AnimatePresence>
          {isWalkthroughOpen && (
            <WalkthroughModal 
              onClose={() => {
                setIsWalkthroughOpen(false);
                localStorage.setItem('touchwise_walkthrough_seen', 'true');
              }} 
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default App;
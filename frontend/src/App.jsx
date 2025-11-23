import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import BreachRadar from './components/BreachRadar';
import PhishingAssassin from './components/PhishingAssassin';
import GhostMode from './components/GhostMode';
import Onboarding from './components/Onboarding';
import WifiSentry from './components/WifiSentry';

function App() {
  const [activeView, setActiveView] = useState('home');
  const [showOnboarding, setShowOnboarding] = useState(true);

  return (
    <>
      {showOnboarding && <Onboarding onComplete={() => setShowOnboarding(false)} />}

      <Layout activeView={activeView} setActiveView={setActiveView}>
        {activeView === 'home' && <Dashboard />}
        {activeView === 'breach-radar' && <BreachRadar />}
        {activeView === 'phishing' && <PhishingAssassin />}
        {activeView === 'wifi' && <WifiSentry />}
        {activeView === 'ghost' && <GhostMode />}
      </Layout>
    </>
  );
}

export default App;

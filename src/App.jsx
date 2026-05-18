import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Compass } from 'lucide-react';
import './App.css';

import Onboarding from './components/Onboarding';
import ProfileBuilder from './components/ProfileBuilder';
import MindMap from './components/MindMap';

function App() {
  const [userData, setUserData] = useState({
    country: 'Sri Lanka',
    qualification: '',
    results: '',
    certifications: '',
    interests: ''
  });

  const updateUserData = (newData) => {
    setUserData(prev => ({ ...prev, ...newData }));
  };

  return (
    <Router>
      <div className="app-container">
        <header>
          <div className="logo">
            <Compass className="logo-icon" size={28} />
            <span>EduGuide<span className="text-gradient">AI</span></span>
          </div>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<Onboarding updateUserData={updateUserData} userData={userData} />} />
            <Route path="/profile" element={<ProfileBuilder updateUserData={updateUserData} userData={userData} />} />
            <Route path="/guidance" element={<MindMap userData={userData} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

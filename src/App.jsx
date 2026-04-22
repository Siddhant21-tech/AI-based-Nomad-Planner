import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { PreferenceProvider } from './context/PreferenceContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import FloatingChat from './components/FloatingChat';
import Welcome from './pages/Welcome';
import Dashboard from './pages/Dashboard';
import TravelPlanner from './pages/TravelPlanner';
import StayFinder from './pages/StayFinder';
import SchedulePlanner from './pages/SchedulePlanner';
import BudgetOptimizer from './pages/BudgetOptimizer';
import ConnectivityPredictor from './pages/ConnectivityPredictor';
import NomadScore from './pages/NomadScore';
import FamousPlaces from './pages/FamousPlaces';
import AIChat from './pages/AIChat';
import { storage } from './utils/storage';
import './App.css';

export default function App() {
    const [mood, setMood] = useState(() => storage.getMood());
    const [welcomed, setWelcomed] = useState(false);

    const handleMoodChange = (newMood) => {
        setMood(newMood);
        storage.setMood(newMood);
    };

    const handleWelcomeComplete = () => {
        localStorage.setItem('nomad_welcomed', 'true');
        setWelcomed(true);
    };

    if (!welcomed) {
        return (
            <PreferenceProvider>
                <Welcome onComplete={handleWelcomeComplete} />
            </PreferenceProvider>
        );
    }

    return (
        <PreferenceProvider>
            <BrowserRouter>
                <div className="app-layout">
                    <Sidebar />
                    <div className="main-area">
                        <Header mood={mood} onMoodChange={handleMoodChange} />
                        <div className="page-content">
                            <Routes>
                                <Route path="/" element={<Dashboard />} />
                                <Route path="/travel" element={<TravelPlanner />} />
                                <Route path="/stays" element={<StayFinder />} />
                                <Route path="/schedule" element={<SchedulePlanner mood={mood} />} />
                                <Route path="/budget" element={<BudgetOptimizer />} />
                                <Route path="/connectivity" element={<ConnectivityPredictor />} />
                                <Route path="/nomad-score" element={<NomadScore />} />
                                <Route path="/famous-places" element={<FamousPlaces />} />
                                <Route path="/chat" element={<AIChat />} />
                            </Routes>
                        </div>
                    </div>
                    <FloatingChat />
                </div>
            </BrowserRouter>
        </PreferenceProvider>
    );
}

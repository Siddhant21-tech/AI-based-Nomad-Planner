import { useState } from 'react';
import { motion } from 'framer-motion';
import './Welcome.css';

export default function Welcome({ onComplete }) {
    const [step, setStep] = useState(0);

    return (
        <div className="welcome-screen">
            <div className="welcome-bg-orbs">
                <div className="orb orb-1" />
                <div className="orb orb-2" />
                <div className="orb orb-3" />
            </div>

            {step === 0 && (
                <motion.div className="welcome-content" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                    <div className="welcome-logo">🌍</div>
                    <h1 className="welcome-title">
                        Nomad<span className="accent">AI</span>
                    </h1>
                    <p className="welcome-tagline">Your AI-Powered Digital Nomad Planner</p>
                    <div className="welcome-features">
                        <div className="wf-item"><span>✈️</span> Smart Travel Planning</div>
                        <div className="wf-item"><span>🤖</span> AI Chat with Voice</div>
                        <div className="wf-item"><span>🗺️</span> Worldwide Destinations</div>
                        <div className="wf-item"><span>💰</span> Budget Optimization</div>
                        <div className="wf-item"><span>📅</span> Mood-Based Scheduling</div>
                        <div className="wf-item"><span>🏛️</span> Famous Places Finder</div>
                    </div>
                    <button className="welcome-cta" onClick={() => setStep(1)}>
                        Get Started →
                    </button>
                </motion.div>
            )}

            {step === 1 && (
                <motion.div className="welcome-content" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                    <div className="welcome-logo">🤖</div>
                    <h2>How NomadAI Works</h2>
                    <div className="welcome-steps-list">
                        <div className="ws-step">
                            <div className="ws-num">1</div>
                            <div>
                                <strong>Tell me your preferences</strong>
                                <p>Budget, duration, travel style — I'll ask questions to understand you better</p>
                            </div>
                        </div>
                        <div className="ws-step">
                            <div className="ws-num">2</div>
                            <div>
                                <strong>Get AI-powered suggestions</strong>
                                <p>I'll recommend cities from all over the world with famous places, costs & maps</p>
                            </div>
                        </div>
                        <div className="ws-step">
                            <div className="ws-num">3</div>
                            <div>
                                <strong>Chat anytime, anywhere</strong>
                                <p>Use the 💬 floating chat or 🎤 voice — I remember our conversation!</p>
                            </div>
                        </div>
                    </div>
                    <button className="welcome-cta" onClick={onComplete}>
                        Let's Plan My Adventure! 🚀
                    </button>
                </motion.div>
            )}
        </div>
    );
}

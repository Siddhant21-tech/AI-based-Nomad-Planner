import { motion } from 'framer-motion';
import { MdSignalWifi4Bar, MdSignalWifi3Bar, MdSignalWifi2Bar } from 'react-icons/md';
import { cities } from '../data/demoData';
import './ConnectivityPredictor.css';

function getWifiIcon(reliability) {
    if (reliability >= 90) return <MdSignalWifi4Bar />;
    if (reliability >= 75) return <MdSignalWifi3Bar />;
    return <MdSignalWifi2Bar />;
}

function getGrade(reliability) {
    if (reliability >= 90) return { label: 'Excellent', color: '#06d6a0' };
    if (reliability >= 80) return { label: 'Good', color: '#3b82f6' };
    if (reliability >= 70) return { label: 'Fair', color: '#f59e0b' };
    return { label: 'Poor', color: '#ef4444' };
}

export default function ConnectivityPredictor() {
    const sorted = [...cities].sort((a, b) => b.internet.reliability - a.internet.reliability);

    return (
        <div className="connectivity">
            <div className="page-header">
                <h1>📶 Connectivity Predictor</h1>
                <p>AI-predicted internet quality for top digital nomad cities</p>
            </div>

            <div className="cn-grid">
                {sorted.map((city, i) => {
                    const grade = getGrade(city.internet.reliability);
                    return (
                        <motion.div key={city.id} className="cn-card glass-card" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                            <div className="cn-card-top">
                                <div className="cn-wifi-icon" style={{ color: grade.color }}>{getWifiIcon(city.internet.reliability)}</div>
                                <div className="cn-grade" style={{ color: grade.color }}>{grade.label}</div>
                            </div>
                            <h3>{city.name}</h3>
                            <div className="cn-metrics">
                                <div className="cn-metric">
                                    <span className="cn-metric-label">Speed</span>
                                    <span className="cn-metric-value">{city.internet.speed}</span>
                                </div>
                                <div className="cn-metric">
                                    <span className="cn-metric-label">Reliability</span>
                                    <div className="cn-bar-wrap">
                                        <div className="score-bar">
                                            <div className="score-bar-fill" style={{ width: `${city.internet.reliability}%`, background: grade.color }} />
                                        </div>
                                        <span className="cn-bar-val">{city.internet.reliability}%</span>
                                    </div>
                                </div>
                                <div className="cn-metric">
                                    <span className="cn-metric-label">Coverage</span>
                                    <span className="cn-metric-value">{city.internet.coverage}</span>
                                </div>
                                <div className="cn-metric">
                                    <span className="cn-metric-label">WiFi Score</span>
                                    <span className="cn-metric-value" style={{ color: grade.color }}>{city.wifi}/10</span>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}

import { motion } from 'framer-motion';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { cities } from '../data/demoData';
import './NomadScore.css';

export default function NomadScore() {
    const sorted = [...cities].sort((a, b) => b.nomadScore - a.nomadScore);

    return (
        <div className="nomad-score">
            <div className="page-header">
                <h1>⭐ Nomad Score</h1>
                <p>How each city ranks across WiFi, Cost, Safety, and Fun</p>
            </div>

            <div className="ns-leaderboard glass-card">
                <h3>🏆 Nomad City Leaderboard</h3>
                <div className="ns-lb-list">
                    {sorted.map((city, i) => (
                        <motion.div key={city.id} className="ns-lb-item" initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}>
                            <span className={`ns-rank ${i < 3 ? `top-${i + 1}` : ''}`}>{i + 1}</span>
                            <img src={city.image} alt={city.name} className="ns-lb-img" />
                            <div className="ns-lb-info">
                                <h4>{city.name}</h4>
                                <span className="ns-lb-tags">{city.tags.join(' · ')}</span>
                            </div>
                            <div className="ns-lb-score">
                                <span className="ns-lb-score-val">{city.nomadScore}</span>
                                <span className="ns-lb-score-label">/ 10</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <div className="ns-charts">
                {sorted.map((city, i) => {
                    const radarData = [
                        { metric: 'WiFi', value: city.wifi },
                        { metric: 'Cost', value: city.cost },
                        { metric: 'Safety', value: city.safety },
                        { metric: 'Fun', value: city.fun },
                    ];
                    return (
                        <motion.div key={city.id} className="ns-chart-card glass-card" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                            <h3>{city.name}</h3>
                            <ResponsiveContainer width="100%" height={220}>
                                <RadarChart data={radarData}>
                                    <PolarGrid stroke="rgba(255,255,255,0.08)" />
                                    <PolarAngleAxis dataKey="metric" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                                    <PolarRadiusAxis domain={[0, 10]} tick={false} axisLine={false} />
                                    <Radar dataKey="value" stroke="#06d6a0" fill="#06d6a0" fillOpacity={0.2} strokeWidth={2} />
                                    <Tooltip contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px', color: '#f1f5f9' }} />
                                </RadarChart>
                            </ResponsiveContainer>
                            <div className="ns-metrics-row">
                                <span>📶 {city.wifi}</span>
                                <span>💰 {city.cost}</span>
                                <span>🛡️ {city.safety}</span>
                                <span>🎉 {city.fun}</span>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}

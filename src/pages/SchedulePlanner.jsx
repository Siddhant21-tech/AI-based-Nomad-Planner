import { motion } from 'framer-motion';
import { moodProfiles } from '../data/demoData';
import './SchedulePlanner.css';

const typeColors = { work: '#8b5cf6', rest: '#06d6a0', explore: '#f59e0b' };
const typeEmojis = { work: '💻', rest: '😌', explore: '🗺️' };

export default function SchedulePlanner({ mood }) {
    const profile = moodProfiles[mood] || moodProfiles.chill;

    return (
        <div className="schedule-planner">
            <div className="page-header">
                <h1>📅 AI Daily Schedule</h1>
                <p>Your mood-aware daily plan — switch moods in the header to see different schedules</p>
            </div>

            <div className="sp-mood-banner glass-card" style={{ borderLeft: `3px solid ${profile.color}` }}>
                <span className="sp-mood-emoji">{profile.emoji}</span>
                <div>
                    <h3>Current Mood: {profile.label}</h3>
                    <p>Your schedule is optimized for a <strong>{profile.label.toLowerCase()}</strong> day</p>
                </div>
            </div>

            <div className="sp-stats">
                {(() => {
                    const work = profile.schedule.filter(s => s.type === 'work').length;
                    const rest = profile.schedule.filter(s => s.type === 'rest').length;
                    const explore = profile.schedule.filter(s => s.type === 'explore').length;
                    return (
                        <>
                            <div className="sp-stat glass-card">
                                <span className="sp-stat-icon" style={{ background: typeColors.work }}>💻</span>
                                <span className="sp-stat-val">{work} blocks</span>
                                <span className="sp-stat-label">Work</span>
                            </div>
                            <div className="sp-stat glass-card">
                                <span className="sp-stat-icon" style={{ background: typeColors.rest }}>😌</span>
                                <span className="sp-stat-val">{rest} blocks</span>
                                <span className="sp-stat-label">Rest</span>
                            </div>
                            <div className="sp-stat glass-card">
                                <span className="sp-stat-icon" style={{ background: typeColors.explore }}>🗺️</span>
                                <span className="sp-stat-val">{explore} blocks</span>
                                <span className="sp-stat-label">Explore</span>
                            </div>
                        </>
                    );
                })()}
            </div>

            <div className="sp-timeline">
                {profile.schedule.map((item, i) => (
                    <motion.div
                        key={i}
                        className="sp-block glass-card"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.06 }}
                    >
                        <div className="sp-time-col">
                            <span className="sp-time">{item.time}</span>
                            <span className="sp-duration">{item.duration}</span>
                        </div>
                        <div className="sp-line-col">
                            <div className="sp-dot" style={{ background: typeColors[item.type] }} />
                            {i < profile.schedule.length - 1 && <div className="sp-connector" style={{ background: typeColors[item.type] }} />}
                        </div>
                        <div className="sp-content">
                            <span className="sp-emoji">{typeEmojis[item.type]}</span>
                            <div>
                                <h4>{item.activity}</h4>
                                <span className="sp-type-badge" style={{ background: `${typeColors[item.type]}20`, color: typeColors[item.type] }}>
                                    {item.type}
                                </span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}

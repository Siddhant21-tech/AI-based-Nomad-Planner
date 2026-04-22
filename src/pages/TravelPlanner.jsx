import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MdSearch, MdFlight, MdPlace, MdMap } from 'react-icons/md';
import { generateTravelSuggestions } from '../utils/ai';
import MapEmbed from '../components/MapEmbed';
import './TravelPlanner.css';

const tagOptions = ['Beach', 'Mountains', 'City', 'Culture', 'Nightlife', 'Budget', 'Best WiFi', 'Safe', 'Adventure'];

export default function TravelPlanner() {
    const [budget, setBudget] = useState('');
    const [duration, setDuration] = useState('');
    const [selectedTags, setSelectedTags] = useState([]);
    const [results, setResults] = useState(null);
    const [aiText, setAiText] = useState('');
    const [loading, setLoading] = useState(false);

    const toggleTag = (tag) => {
        setSelectedTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);
    };

    const handleSearch = async () => {
        setLoading(true);
        const res = await generateTravelSuggestions({
            maxBudget: parseInt(budget) || 100000,
            duration: parseInt(duration) || 14,
            tags: selectedTags
        });
        setResults(res.cities);
        if (res.text) setAiText(res.text);
        setLoading(false);
    };

    return (
        <div className="travel-planner">
            <div className="page-header">
                <h1>✈️ Smart Travel Planner</h1>
                <p>Enter your preferences and let AI find the perfect destinations</p>
            </div>

            <div className="tp-form glass-card">
                <div className="tp-form-row">
                    <div className="input-group">
                        <label>Monthly Budget (₹)</label>
                        <input className="input-field" type="number" placeholder="e.g. 50000" value={budget} onChange={e => setBudget(e.target.value)} />
                    </div>
                    <div className="input-group">
                        <label>Duration (days)</label>
                        <input className="input-field" type="number" placeholder="e.g. 14" value={duration} onChange={e => setDuration(e.target.value)} />
                    </div>
                </div>

                <div className="tp-tags">
                    <label>Preferences</label>
                    <div className="tp-tag-list">
                        {tagOptions.map(tag => (
                            <button key={tag} className={`chip ${selectedTags.includes(tag) ? 'active' : ''}`} onClick={() => toggleTag(tag)}>
                                {tag}
                            </button>
                        ))}
                    </div>
                </div>

                <button className="btn btn-primary tp-search-btn" onClick={handleSearch} disabled={loading}>
                    {loading ? <><span className="spinner" /> Finding cities...</> : <><MdSearch /> Find Destinations</>}
                </button>
            </div>

            {aiText && (
                <motion.div className="ai-response glass-card" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                    <h3>🤖 AI Recommendation</h3>
                    <p style={{ whiteSpace: 'pre-wrap' }}>{aiText}</p>
                </motion.div>
            )}

            <AnimatePresence>
                {results && (
                    <motion.div className="tp-results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
                        <h2 className="section-title"><MdFlight /> Suggested Destinations</h2>
                        <div className="tp-city-grid">
                            {results.map((city, i) => (
                                <motion.div key={city.id} className="tp-city-card glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                                    <div className="tp-city-img-wrap">
                                        <img src={city.image} alt={city.name} />
                                        <div className="tp-city-overlay">
                                            <span className="tp-score-badge">{city.nomadScore} ⭐ Nomad Score</span>
                                        </div>
                                    </div>
                                    <div className="tp-city-body">
                                        <h3>{city.name}</h3>
                                        <p className="tp-city-desc">{city.description}</p>
                                        <div className="tp-city-meta">
                                            <span>💰 {city.budget}</span>
                                            <span>📶 {city.wifi}/10 WiFi</span>
                                            <span>🛡️ {city.safety}/10 Safety</span>
                                            <span>📅 Best: {city.bestMonths}</span>
                                        </div>
                                        <div className="tp-city-tags">
                                            {city.tags.map(t => <span key={t} className="chip active">{t}</span>)}
                                        </div>

                                        {city.famousPlaces && (
                                            <div className="tp-famous">
                                                <h4><MdPlace /> Must-Visit Places</h4>
                                                {city.famousPlaces.map(p => (
                                                    <div key={p.name} className="tp-place-item">
                                                        <span className="tp-place-type">{p.type}</span>
                                                        <strong>{p.name}</strong>
                                                        <span className="tp-place-desc"> — {p.description}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        <div className="tp-map-section">
                                            <h4><MdMap /> Location on Map</h4>
                                            <MapEmbed query={`${city.name} tourist attractions`} height={200} />
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

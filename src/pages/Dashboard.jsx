import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MdFlight, MdAccountBalanceWallet, MdWifi, MdStar, MdTrendingUp, MdPlace, MdArrowForward, MdClose, MdMap, MdArrowBack } from 'react-icons/md';
import { usePreferences } from '../context/PreferenceContext';
import { generateTravelSuggestions, getCityDetails } from '../utils/ai';
import { cities as sampleCities } from '../data/demoData';
import MapEmbed from '../components/MapEmbed';
import './Dashboard.css';

const tagOptions = ['Beach', 'Mountains', 'City', 'Culture', 'Nightlife', 'Budget', 'Adventure', 'Safe', 'Best WiFi', 'Luxury', 'Food'];

// ── Onboarding ────────────────────────────────────────
function Onboarding({ onComplete }) {
    const [step, setStep] = useState(0);
    const [budget, setBudget] = useState('');
    const [duration, setDuration] = useState('');
    const [tags, setTags] = useState([]);
    const [loading, setLoading] = useState(false);

    const toggleTag = (t) => setTags(prev => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]);

    const handleFinish = async () => {
        setLoading(true);
        const res = await generateTravelSuggestions({ maxBudget: parseInt(budget) || 80000, duration: parseInt(duration) || 14, tags });
        onComplete({ budget, duration, travelStyle: tags, aiSuggestions: res });
        setLoading(false);
    };

    const steps = [
        <motion.div key="welcome" className="ob-step" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
            <div className="ob-emoji">🌍</div>
            <h2>Welcome, Nomad!</h2>
            <p>Let me help you plan the perfect trip. I'll ask a few quick questions to give you personalized AI recommendations.</p>
            <button className="btn btn-primary" onClick={() => setStep(1)}>Let's Go <MdArrowForward /></button>
        </motion.div>,
        <motion.div key="budget" className="ob-step" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
            <div className="ob-emoji">💰</div>
            <h2>What's your monthly budget?</h2>
            <p>This helps me find cities that match your wallet</p>
            <input className="input-field ob-input" type="number" placeholder="e.g. 50000" value={budget} onChange={e => setBudget(e.target.value)} autoFocus />
            <span className="ob-hint">in INR (₹) per month</span>
            <button className="btn btn-primary" onClick={() => setStep(2)} disabled={!budget}>Next <MdArrowForward /></button>
        </motion.div>,
        <motion.div key="duration" className="ob-step" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
            <div className="ob-emoji">📅</div>
            <h2>How long do you plan to travel?</h2>
            <input className="input-field ob-input" type="number" placeholder="e.g. 14" value={duration} onChange={e => setDuration(e.target.value)} autoFocus />
            <span className="ob-hint">number of days</span>
            <button className="btn btn-primary" onClick={() => setStep(3)} disabled={!duration}>Next <MdArrowForward /></button>
        </motion.div>,
        <motion.div key="prefs" className="ob-step" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
            <div className="ob-emoji">✨</div>
            <h2>What's your travel style?</h2>
            <p>Pick everything that excites you</p>
            <div className="ob-tags">
                {tagOptions.map(t => (
                    <button key={t} className={`chip ${tags.includes(t) ? 'active' : ''}`} onClick={() => toggleTag(t)}>{t}</button>
                ))}
            </div>
            <button className="btn btn-primary" onClick={handleFinish} disabled={tags.length === 0 || loading}>
                {loading ? '🤖 AI is finding cities...' : <>Get My Recommendations <MdArrowForward /></>}
            </button>
        </motion.div>
    ];

    return (
        <div className="onboarding">
            <div className="ob-progress">
                {[0, 1, 2, 3].map(i => <div key={i} className={`ob-dot ${step >= i ? 'active' : ''}`} />)}
            </div>
            <AnimatePresence mode="wait">{steps[step]}</AnimatePresence>
        </div>
    );
}

// ── City Detail Panel ──────────────────────────────────
function CityDetail({ city, onBack }) {
    const [aiDetails, setAiDetails] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        (async () => {
            setLoading(true);
            const res = await getCityDetails(city.name);
            setAiDetails(res.text);
            setLoading(false);
        })();
    }, [city.name]);

    const imgQuery = encodeURIComponent(city.name.split(',')[0] + ' city skyline');

    return (
        <motion.div className="city-detail" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }}>
            <button className="btn btn-secondary detail-back-btn" onClick={onBack}>
                <MdArrowBack /> Back to Dashboard
            </button>

            <div className="detail-hero">
                <img src={city.image} alt={city.name} className="detail-hero-img" />
                <div className="detail-hero-overlay">
                    <h1>{city.name}</h1>
                    <div className="detail-badges">
                        <span className="detail-badge">⭐ {city.nomadScore} Nomad Score</span>
                        <span className="detail-badge">💰 {city.budget}</span>
                        <span className="detail-badge">📶 {city.wifi}/10 WiFi</span>
                        <span className="detail-badge">🛡️ {city.safety}/10 Safety</span>
                    </div>
                </div>
            </div>

            <p className="detail-desc">{city.description}</p>
            <div className="detail-tags">
                {city.tags.map(t => <span key={t} className="chip active">{t}</span>)}
            </div>

            {/* Gallery-style images */}
            <div className="detail-gallery">
                <img src={`https://source.unsplash.com/400x250/?${encodeURIComponent(city.name.split(',')[0])},landmark`} alt={`${city.name} landmark`} />
                <img src={`https://source.unsplash.com/400x250/?${encodeURIComponent(city.name.split(',')[0])},street,food`} alt={`${city.name} food`} />
                <img src={`https://source.unsplash.com/400x250/?${encodeURIComponent(city.name.split(',')[0])},nature`} alt={`${city.name} nature`} />
            </div>

            {/* Famous Places */}
            {city.famousPlaces && (
                <div className="detail-section">
                    <h2><MdPlace /> Must-Visit Places</h2>
                    <div className="detail-places-grid">
                        {city.famousPlaces.map(p => (
                            <div key={p.name} className="detail-place-card glass-card">
                                <div className="detail-place-type">{p.type}</div>
                                <h4>{p.name}</h4>
                                <p>{p.description}</p>
                                <a href={`https://www.google.com/maps/search/${encodeURIComponent(p.name + ' ' + city.name)}`} target="_blank" rel="noopener noreferrer" className="fp-map-link">📍 View on Map</a>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Google Map */}
            <div className="detail-section">
                <h2><MdMap /> Explore on Map</h2>
                <MapEmbed query={`${city.name} tourist attractions`} height={300} />
            </div>

            {/* AI Details */}
            <div className="detail-section">
                <h2>🤖 AI Travel Guide</h2>
                {loading ? (
                    <div className="detail-loading"><span className="spinner" /> Generating detailed city guide...</div>
                ) : (
                    <div className="detail-ai-text glass-card" dangerouslySetInnerHTML={{
                        __html: aiDetails.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br/>')
                    }} />
                )}
            </div>
        </motion.div>
    );
}

// ── Main Dashboard ─────────────────────────────────────
export default function Dashboard() {
    const { prefs, updatePrefs } = usePreferences();
    const [suggestedCities, setSuggestedCities] = useState([]);
    const [selectedCity, setSelectedCity] = useState(null);

    useEffect(() => {
        if (prefs.aiSuggestions?.cities) {
            setSuggestedCities(prefs.aiSuggestions.cities);
        }
    }, [prefs.aiSuggestions]);

    // Match AI-mentioned city names to sample data for cards
    const aiTrackedMatches = (prefs.aiCities || []).map(name =>
        sampleCities.find(c => c.name.toLowerCase().includes(name.toLowerCase()))
    ).filter(Boolean);

    // Remove duplicates from suggested
    const suggestedIds = new Set(suggestedCities.map(c => c.id));
    const extraCities = aiTrackedMatches.filter(c => !suggestedIds.has(c.id));

    const handleOnboardComplete = (data) => {
        updatePrefs({ ...data, onboarded: true });
    };

    if (!prefs.onboarded) {
        return <Onboarding onComplete={handleOnboardComplete} />;
    }

    const displayCities = suggestedCities.length > 0 ? suggestedCities : sampleCities.slice(0, 6);
    const totalBudget = parseInt(prefs.budget) || 50000;

    if (selectedCity) {
        return <CityDetail city={selectedCity} onBack={() => setSelectedCity(null)} />;
    }

    const stats = [
        { icon: <MdFlight />, label: 'Matched Cities', value: `${displayCities.length}`, gradient: 'linear-gradient(135deg, #06d6a0, #3b82f6)' },
        { icon: <MdAccountBalanceWallet />, label: 'Your Budget', value: `₹${totalBudget.toLocaleString()}/mo`, gradient: 'linear-gradient(135deg, #8b5cf6, #ec4899)' },
        { icon: <MdTrendingUp />, label: 'AI-Tracked', value: `${(prefs.aiCities || []).length} cities`, gradient: 'linear-gradient(135deg, #f59e0b, #06d6a0)' },
        { icon: <MdStar />, label: 'Trip Duration', value: `${prefs.duration || 14} days`, gradient: 'linear-gradient(135deg, #f59e0b, #ef4444)' },
    ];

    const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
    const fadeUp = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

    return (
        <div className="dashboard">
            <div className="page-header">
                <h1>Your AI-Personalized Dashboard</h1>
                <p>₹{totalBudget.toLocaleString()}/mo · {prefs.duration} days · {prefs.travelStyle?.join(', ')}
                    {prefs.lastUpdated && <span className="live-dot"> 🔴 Live</span>}
                </p>
                <button className="btn btn-secondary" style={{ marginTop: 10 }} onClick={() => updatePrefs({ onboarded: false, aiSuggestions: null, aiCities: [], chatInsights: [] })}>
                    ↻ Re-take Preference Quiz
                </button>
            </div>

            {prefs.aiSuggestions?.text && (
                <motion.div className="ai-banner glass-card" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                    <h3>🤖 AI Recommendation</h3>
                    <p style={{ whiteSpace: 'pre-wrap', fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{prefs.aiSuggestions.text}</p>
                </motion.div>
            )}

            <motion.div className="stats-grid" variants={container} initial="hidden" animate="show">
                {stats.map((s, i) => (
                    <motion.div key={i} className="stat-card glass-card" variants={fadeUp}>
                        <div className="stat-icon" style={{ background: s.gradient }}>{s.icon}</div>
                        <div className="stat-info">
                            <span className="stat-value">{s.value}</span>
                            <span className="stat-label">{s.label}</span>
                        </div>
                    </motion.div>
                ))}
            </motion.div>

            <motion.div className="dashboard-section" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                <h2 className="section-title"><MdTrendingUp /> AI-Suggested Cities — Click for Details</h2>
                <div className="city-grid">
                    {displayCities.map(city => (
                        <motion.div key={city.id} className="city-preview glass-card" onClick={() => setSelectedCity(city)} whileHover={{ y: -6, boxShadow: '0 8px 32px rgba(6, 214, 160, 0.2)' }} style={{ cursor: 'pointer' }}>
                            <div className="city-img-wrap">
                                <img src={city.image} alt={city.name} className="city-img" />
                                <div className="city-badge">{city.nomadScore} ⭐</div>
                            </div>
                            <div className="city-info">
                                <h3>{city.name}</h3>
                                <p className="city-budget">{city.budget}</p>
                                <div className="city-tags">
                                    {city.tags.map(t => <span key={t} className="chip">{t}</span>)}
                                </div>
                                <div className="city-scores">
                                    <ScoreItem label="WiFi" value={city.wifi} color="#3b82f6" />
                                    <ScoreItem label="Safety" value={city.safety} color="#06d6a0" />
                                    <ScoreItem label="Fun" value={city.fun} color="#ec4899" />
                                </div>
                                <div className="city-click-hint">Click for full AI guide →</div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* ── AI-Tracked Cities (from chat conversations) ── */}
            {extraCities.length > 0 && (
                <motion.div className="dashboard-section" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} key={prefs.lastUpdated}>
                    <h2 className="section-title">🔥 AI-Recommended from Chat <span className="live-badge">LIVE</span></h2>
                    <div className="city-grid">
                        {extraCities.map(city => (
                            <motion.div key={city.id} className="city-preview glass-card" onClick={() => setSelectedCity(city)} whileHover={{ y: -6 }} style={{ cursor: 'pointer' }} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
                                <div className="city-img-wrap">
                                    <img src={city.image} alt={city.name} className="city-img" />
                                    <div className="city-badge">{city.nomadScore} ⭐</div>
                                </div>
                                <div className="city-info">
                                    <h3>{city.name}</h3>
                                    <p className="city-budget">{city.budget}</p>
                                    <div className="city-tags">
                                        {city.tags.slice(0, 3).map(t => <span key={t} className="chip">{t}</span>)}
                                    </div>
                                    <div className="city-click-hint">Click for full AI guide →</div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            )}

            {/* ── AI-tracked city names (including non-sample) ── */}
            {(prefs.aiCities || []).length > 0 && (
                <motion.div className="dashboard-section" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}>
                    <h2 className="section-title"><MdPlace /> Cities AI is Tracking for You</h2>
                    <div className="ai-city-chips">
                        {(prefs.aiCities || []).map(name => (
                            <span key={name} className="chip active">{name}</span>
                        ))}
                    </div>
                </motion.div>
            )}

            {/* ── Live Chat Insights ── */}
            {prefs.chatInsights?.length > 0 && (
                <motion.div className="dashboard-section" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} key={`insights-${prefs.lastUpdated}`}>
                    <h2 className="section-title">🤖 Latest AI Insights <span className="live-badge">LIVE</span></h2>
                    <div className="insights-list">
                        {prefs.chatInsights.slice(-3).map((insight, i) => (
                            <motion.div key={i} className="insight-card glass-card" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}>
                                <p dangerouslySetInnerHTML={{ __html: insight.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br/>') }} />
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            )}
        </div>
    );
}

function ScoreItem({ label, value, color }) {
    return (
        <div className="score-item">
            <div className="score-header">
                <span>{label}</span>
                <span style={{ color }}>{value}/10</span>
            </div>
            <div className="score-bar">
                <div className="score-bar-fill" style={{ width: `${value * 10}%`, background: color }} />
            </div>
        </div>
    );
}

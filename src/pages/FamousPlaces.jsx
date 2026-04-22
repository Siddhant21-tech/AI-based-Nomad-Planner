import { useState } from 'react';
import { motion } from 'framer-motion';
import { MdPlace, MdSearch, MdMap } from 'react-icons/md';
import { cities } from '../data/demoData';
import { getFamousPlaces } from '../utils/ai';
import MapEmbed from '../components/MapEmbed';
import './FamousPlaces.css';

const typeIcons = { Heritage: '🏛️', Nature: '🌿', Culture: '🎭', Adventure: '🧗', Beach: '🏖️', Food: '🍜' };
const typeColors = { Heritage: '#f59e0b', Nature: '#06d6a0', Culture: '#ec4899', Adventure: '#ef4444', Beach: '#3b82f6', Food: '#8b5cf6' };

export default function FamousPlaces() {
    const [selectedCity, setSelectedCity] = useState(null);
    const [aiText, setAiText] = useState('');
    const [customCity, setCustomCity] = useState('');
    const [loading, setLoading] = useState(false);
    const [searchedName, setSearchedName] = useState('');

    const handleCitySelect = (city) => {
        setSelectedCity(city);
        setSearchedName(city.name);
        setAiText('');
    };

    const handleCustomSearch = async () => {
        if (!customCity.trim()) return;
        setLoading(true);
        setSelectedCity(null);
        setSearchedName(customCity.trim());

        // First check if it matches a sample city
        const match = cities.find(c => c.name.toLowerCase().includes(customCity.toLowerCase()));
        if (match) {
            setSelectedCity(match);
            setLoading(false);
            return;
        }

        // Otherwise, use AI to get info about any city worldwide
        const res = await getFamousPlaces(customCity);
        if (res.type === 'ai' && res.text) {
            setAiText(res.text);
        } else if (res.places?.length > 0) {
            setSelectedCity({ name: customCity, famousPlaces: res.places });
        } else {
            setAiText(`I don't have pre-loaded data for "${customCity}", but here's what I recommend: Use the AI Chat (💬 button at bottom-right) to ask me about any city worldwide! I can give you real-time recommendations for famous places, budgets, WiFi quality, and more for ANY destination on Earth.`);
        }
        setLoading(false);
    };

    return (
        <div className="famous-places">
            <div className="page-header">
                <h1>🏛️ Famous Places</h1>
                <p>Search <strong>any city in the world</strong> — AI will recommend must-visit attractions</p>
            </div>

            <div className="fp-search glass-card">
                <div className="fp-search-row">
                    <input className="input-field" placeholder="Search any city worldwide (e.g. Paris, Tokyo, Mumbai, New York...)" value={customCity} onChange={e => setCustomCity(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleCustomSearch()} />
                    <button className="btn btn-primary" onClick={handleCustomSearch} disabled={loading}>
                        {loading ? <span className="spinner" /> : <MdSearch />} Search
                    </button>
                </div>
                <div className="fp-quick-cities">
                    <span>Quick select:</span>
                    {cities.map(c => (
                        <button key={c.id} className={`chip ${selectedCity?.id === c.id ? 'active' : ''}`} onClick={() => handleCitySelect(c)}>
                            {c.name.split(',')[0]}
                        </button>
                    ))}
                </div>
            </div>

            {aiText && (
                <motion.div className="fp-ai-response glass-card" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                    <h3>🤖 AI Recommendations</h3>
                    <p style={{ whiteSpace: 'pre-wrap' }} dangerouslySetInnerHTML={{ __html: aiText.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br/>') }} />
                    {searchedName && <MapEmbed query={`${searchedName} tourist attractions`} height={250} />}
                </motion.div>
            )}

            {selectedCity && selectedCity.famousPlaces && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <h2 className="section-title"><MdPlace /> Must-Visit in {selectedCity.name}</h2>

                    <div className="fp-map-section glass-card">
                        <h3><MdMap /> Explore on Map</h3>
                        <MapEmbed query={`${selectedCity.name} famous places`} height={300} />
                    </div>

                    <div className="fp-grid">
                        {selectedCity.famousPlaces.map((place, i) => (
                            <motion.div key={place.name} className="fp-card glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                                <div className="fp-card-top">
                                    <span className="fp-icon">{typeIcons[place.type] || '📍'}</span>
                                    <span className="fp-type" style={{ background: `${typeColors[place.type] || '#64748b'}18`, color: typeColors[place.type] || '#64748b' }}>
                                        {place.type}
                                    </span>
                                </div>
                                <h3>{place.name}</h3>
                                <p className="fp-desc">{place.description}</p>
                                <a className="fp-map-link" href={`https://www.google.com/maps/search/${encodeURIComponent(place.name + ' ' + selectedCity.name)}`} target="_blank" rel="noopener noreferrer">
                                    📍 View on Google Maps
                                </a>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            )}

            {!selectedCity && !aiText && (
                <div className="fp-empty">
                    <div className="fp-empty-icon">🗺️</div>
                    <h3>Discover Amazing Places Worldwide</h3>
                    <p>Search for <strong>any city on Earth</strong> — Paris, New York, Mumbai, Sydney, Cairo — or quick-select from popular nomad cities above. The AI will provide real-time recommendations!</p>
                </div>
            )}
        </div>
    );
}

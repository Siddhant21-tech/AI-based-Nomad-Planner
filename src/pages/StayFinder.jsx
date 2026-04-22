import { useState } from 'react';
import { motion } from 'framer-motion';
import { MdWifi, MdAttachMoney, MdStar, MdLocationOn } from 'react-icons/md';
import { cities } from '../data/demoData';
import './StayFinder.css';

const filters = ['All', 'Co-Working', 'Hostel', 'Apartment', 'Villa', 'Hotel'];

export default function StayFinder() {
    const [selectedCity, setSelectedCity] = useState(cities[0]);
    const [activeFilter, setActiveFilter] = useState('All');

    const allStays = [
        ...(selectedCity.coWorkingSpaces || []).map(s => ({ ...s, category: 'Co-Working' })),
        ...(selectedCity.stays || []).map(s => ({ ...s, category: s.type }))
    ];

    const filtered = activeFilter === 'All' ? allStays : allStays.filter(s => s.category === activeFilter);

    return (
        <div className="stay-finder">
            <div className="page-header">
                <h1>🏠 Stay & Workspace Finder</h1>
                <p>Find the perfect accommodation and co-working spaces</p>
            </div>

            <div className="sf-city-select glass-card">
                <label>Select City</label>
                <div className="sf-city-tabs">
                    {cities.map(c => (
                        <button key={c.id} className={`chip ${selectedCity.id === c.id ? 'active' : ''}`} onClick={() => setSelectedCity(c)}>
                            {c.name.split(',')[0]}
                        </button>
                    ))}
                </div>
            </div>

            <div className="sf-overview glass-card">
                <div className="sf-ov-item">
                    <MdWifi className="sf-ov-icon" style={{ color: '#3b82f6' }} />
                    <div>
                        <span className="sf-ov-value">{selectedCity.internet.speed}</span>
                        <span className="sf-ov-label">Avg Internet</span>
                    </div>
                </div>
                <div className="sf-ov-item">
                    <MdAttachMoney className="sf-ov-icon" style={{ color: '#06d6a0' }} />
                    <div>
                        <span className="sf-ov-value">{selectedCity.budget}</span>
                        <span className="sf-ov-label">Monthly Budget</span>
                    </div>
                </div>
                <div className="sf-ov-item">
                    <MdStar className="sf-ov-icon" style={{ color: '#f59e0b' }} />
                    <div>
                        <span className="sf-ov-value">{selectedCity.nomadScore}/10</span>
                        <span className="sf-ov-label">Nomad Score</span>
                    </div>
                </div>
                <div className="sf-ov-item">
                    <MdLocationOn className="sf-ov-icon" style={{ color: '#ec4899' }} />
                    <div>
                        <span className="sf-ov-value">{selectedCity.internet.coverage}</span>
                        <span className="sf-ov-label">WiFi Coverage</span>
                    </div>
                </div>
            </div>

            <div className="sf-filters">
                {filters.map(f => (
                    <button key={f} className={`chip ${activeFilter === f ? 'active' : ''}`} onClick={() => setActiveFilter(f)}>
                        {f}
                    </button>
                ))}
            </div>

            <div className="sf-results">
                {filtered.map((item, i) => (
                    <motion.div key={i} className="sf-card glass-card" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                        <div className="sf-card-header">
                            <div>
                                <h3>{item.name}</h3>
                                <span className="sf-card-type">{item.category}</span>
                            </div>
                            <div className="sf-card-price">{item.price}</div>
                        </div>
                        <div className="sf-card-details">
                            {item.rating && <span className="sf-rating">⭐ {item.rating}</span>}
                            {item.wifi && <span className="sf-wifi">📶 {item.wifi}</span>}
                        </div>
                    </motion.div>
                ))}
                {filtered.length === 0 && (
                    <div className="sf-empty">No results found for this filter in {selectedCity.name.split(',')[0]}</div>
                )}
            </div>
        </div>
    );
}

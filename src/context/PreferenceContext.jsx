import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { storage } from '../utils/storage';

const PreferenceContext = createContext();

const defaultPrefs = {
    onboarded: false,
    budget: '',
    duration: '',
    travelStyle: [],
    destination: '',
    aiSuggestions: null,
    selectedCity: null,
    chatInsights: [],
    // Real-time AI-driven data
    aiPlaces: [],          // Places mentioned/recommended by AI
    aiCities: [],          // City names the AI has recommended
    recentTopics: [],      // Recent conversation topics for context
    lastUpdated: null,     // Timestamp of last AI update
};

export function PreferenceProvider({ children }) {
    const [prefs, setPrefs] = useState(() => {
        try {
            const saved = localStorage.getItem('nomad_prefs');
            return saved ? JSON.parse(saved) : defaultPrefs;
        } catch { return defaultPrefs; }
    });

    useEffect(() => {
        localStorage.setItem('nomad_prefs', JSON.stringify(prefs));
    }, [prefs]);

    const updatePrefs = useCallback((updates) => {
        setPrefs(prev => ({ ...prev, ...updates, lastUpdated: Date.now() }));
    }, []);

    // Push a new AI insight from chat — triggers dashboard update
    const pushInsight = useCallback((text) => {
        setPrefs(prev => ({
            ...prev,
            chatInsights: [...(prev.chatInsights || []).slice(-4), text],
            lastUpdated: Date.now(),
        }));
    }, []);

    // Add AI-mentioned city names — other pages react to this
    const addAICities = useCallback((cityNames) => {
        setPrefs(prev => {
            const existing = prev.aiCities || [];
            const unique = [...new Set([...existing, ...cityNames])].slice(-20);
            return { ...prev, aiCities: unique, lastUpdated: Date.now() };
        });
    }, []);

    // Store AI-recommended places with details
    const addAIPlaces = useCallback((places) => {
        setPrefs(prev => {
            const existing = prev.aiPlaces || [];
            // Deduplicate by name
            const names = new Set(existing.map(p => p.name));
            const newPlaces = places.filter(p => !names.has(p.name));
            return { ...prev, aiPlaces: [...existing, ...newPlaces].slice(-30), lastUpdated: Date.now() };
        });
    }, []);

    const resetPrefs = useCallback(() => setPrefs(defaultPrefs), []);

    return (
        <PreferenceContext.Provider value={{
            prefs, updatePrefs, resetPrefs,
            pushInsight, addAICities, addAIPlaces,
        }}>
            {children}
        </PreferenceContext.Provider>
    );
}

// ── Utility: Extract city names from AI text ──────────
const KNOWN_CITIES = [
    'Paris', 'London', 'Tokyo', 'Bangkok', 'Bali', 'Chiang Mai', 'Lisbon', 'Barcelona',
    'Berlin', 'Prague', 'Budapest', 'Istanbul', 'Dubai', 'Singapore', 'Seoul', 'Taipei',
    'Hanoi', 'Ho Chi Minh', 'Da Nang', 'Kuala Lumpur', 'Goa', 'Mumbai', 'Delhi',
    'Jaipur', 'Bangalore', 'Pune', 'Hyderabad', 'Kolkata', 'Chennai', 'Kochi',
    'Cape Town', 'Nairobi', 'Marrakech', 'Cairo', 'Mexico City', 'Medellin',
    'Bogota', 'Lima', 'Buenos Aires', 'Santiago', 'Tbilisi', 'Yerevan',
    'Tulum', 'Playa del Carmen', 'Canggu', 'Ubud', 'Phuket', 'Koh Samui',
    'Porto', 'Athens', 'Rome', 'Florence', 'Amsterdam', 'Copenhagen',
    'Stockholm', 'Oslo', 'Helsinki', 'Vienna', 'Zurich', 'Geneva',
    'Sydney', 'Melbourne', 'Auckland', 'Wellington', 'Vancouver', 'Toronto',
    'Montreal', 'New York', 'San Francisco', 'Los Angeles', 'Austin', 'Miami',
    'Reykjavik', 'Havana', 'Cartagena', 'Cusco', 'La Paz', 'Quito',
    'Zanzibar', 'Accra', 'Lagos', 'Dakar', 'Addis Ababa',
];

export function extractCitiesFromText(text) {
    if (!text) return [];
    const lower = text.toLowerCase();
    return KNOWN_CITIES.filter(city => lower.includes(city.toLowerCase()));
}

export function usePreferences() {
    return useContext(PreferenceContext);
}

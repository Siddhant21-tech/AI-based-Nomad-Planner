// ── localStorage helpers ──

const KEYS = {
    EXPENSES: 'nomad_expenses',
    TRIPS: 'nomad_trips',
    CHAT_HISTORY: 'nomad_chat',
    MOOD: 'nomad_mood',
    SETTINGS: 'nomad_settings'
};

function get(key, fallback = null) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch {
        return fallback;
    }
}

function set(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        console.warn('localStorage write failed:', e);
    }
}

export const storage = {
    getExpenses: () => get(KEYS.EXPENSES, []),
    setExpenses: (data) => set(KEYS.EXPENSES, data),

    getTrips: () => get(KEYS.TRIPS, []),
    setTrips: (data) => set(KEYS.TRIPS, data),

    getChatHistory: () => get(KEYS.CHAT_HISTORY, []),
    setChatHistory: (data) => set(KEYS.CHAT_HISTORY, data),

    getMood: () => get(KEYS.MOOD, 'chill'),
    setMood: (mood) => set(KEYS.MOOD, mood),

    getSettings: () => get(KEYS.SETTINGS, { apiKey: '' }),
    setSettings: (s) => set(KEYS.SETTINGS, s),
};

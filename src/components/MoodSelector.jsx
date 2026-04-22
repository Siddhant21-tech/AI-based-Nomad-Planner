import './MoodSelector.css';

const moods = [
    { key: 'chill', emoji: '😌', label: 'Chill' },
    { key: 'productive', emoji: '💼', label: 'Productive' },
    { key: 'adventure', emoji: '🧗', label: 'Adventure' },
];

export default function MoodSelector({ mood, onMoodChange }) {
    return (
        <div className="mood-selector">
            {moods.map(m => (
                <button
                    key={m.key}
                    className={`mood-btn ${mood === m.key ? 'active' : ''}`}
                    onClick={() => onMoodChange(m.key)}
                    title={m.label}
                >
                    <span className="mood-emoji">{m.emoji}</span>
                    <span className="mood-label">{m.label}</span>
                </button>
            ))}
        </div>
    );
}

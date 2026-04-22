import { MdSettings } from 'react-icons/md';
import MoodSelector from './MoodSelector';
import './Header.css';

export default function Header({ mood, onMoodChange }) {
    const hour = new Date().getHours();
    const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';

    return (
        <header className="app-header">
            <div className="header-left">
                <h2 className="header-greeting">{greeting}, Nomad! 👋</h2>
                <p className="header-subtitle">Plan your next adventure with AI</p>
            </div>
            <div className="header-right">
                <MoodSelector mood={mood} onMoodChange={onMoodChange} />
            </div>
        </header>
    );
}

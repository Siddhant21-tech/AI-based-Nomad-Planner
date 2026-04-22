import { NavLink } from 'react-router-dom';
import {
    MdDashboard, MdFlight, MdHotel, MdSchedule,
    MdAccountBalanceWallet, MdWifi, MdChat, MdStar, MdPlace
} from 'react-icons/md';
import './Sidebar.css';

const navItems = [
    { path: '/', icon: <MdDashboard />, label: 'Dashboard' },
    { path: '/travel', icon: <MdFlight />, label: 'Travel Planner' },
    { path: '/stays', icon: <MdHotel />, label: 'Stay & Workspace' },
    { path: '/schedule', icon: <MdSchedule />, label: 'Daily Schedule' },
    { path: '/budget', icon: <MdAccountBalanceWallet />, label: 'Budget' },
    { path: '/connectivity', icon: <MdWifi />, label: 'Connectivity' },
    { path: '/nomad-score', icon: <MdStar />, label: 'Nomad Score' },
    { path: '/famous-places', icon: <MdPlace />, label: 'Famous Places' },
    { path: '/chat', icon: <MdChat />, label: 'AI Chat' },
];

export default function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="sidebar-brand">
                <span className="brand-icon">🌍</span>
                <span className="brand-text">NomadAI</span>
            </div>
            <nav className="sidebar-nav">
                {navItems.map(item => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                        end={item.path === '/'}
                    >
                        <span className="nav-icon">{item.icon}</span>
                        <span className="nav-label">{item.label}</span>
                    </NavLink>
                ))}
            </nav>
            <div className="sidebar-footer">
                <div className="sidebar-badge">✨ AI Powered</div>
            </div>
        </aside>
    );
}

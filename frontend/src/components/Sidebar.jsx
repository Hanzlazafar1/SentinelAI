import './Sidebar.css';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: '◈', description: 'Overview' },
  { id: 'sentiment', label: 'Sentiment', icon: '🎭', description: 'Emotion Analysis' },
  { id: 'trends', label: 'Trends', icon: '📈', description: 'Topic Detection' },
  { id: 'fakenews', label: 'Fake News', icon: '🛡️', description: 'Credibility Check' },
  { id: 'opinions', label: 'Opinions', icon: '💬', description: 'Discussion Summary' },
];

export default function Sidebar({ activeView, onNavigate }) {
  return (
    <aside className="sidebar" id="main-sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <div className="logo-icon">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <circle cx="14" cy="14" r="12" stroke="url(#logo-gradient)" strokeWidth="2.5" fill="none" />
              <circle cx="14" cy="14" r="6" fill="url(#logo-gradient)" opacity="0.8" />
              <circle cx="14" cy="14" r="2.5" fill="#0a0e1a" />
              <defs>
                <linearGradient id="logo-gradient" x1="0" y1="0" x2="28" y2="28">
                  <stop offset="0%" stopColor="#00d4ff" />
                  <stop offset="100%" stopColor="#a855f7" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className="logo-text">
            <span className="logo-name">SentinelAI</span>
            <span className="logo-subtitle">Intelligence Platform</span>
          </div>
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-label">Analysis Agents</div>
        {navItems.map((item) => (
          <button
            key={item.id}
            id={`nav-${item.id}`}
            className={`nav-item ${activeView === item.id ? 'active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <div className="nav-content">
              <span className="nav-label-text">{item.label}</span>
              <span className="nav-description">{item.description}</span>
            </div>
            {activeView === item.id && <div className="nav-indicator" />}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-status">
          <div className="status-dot" />
          <span>Powered by Groq + LangGraph</span>
        </div>
      </div>
    </aside>
  );
}

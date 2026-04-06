import './Dashboard.css';

const agents = [
  {
    id: 'sentiment',
    icon: '🎭',
    name: 'Sentiment Analysis',
    description: 'Deep emotion detection, confidence scoring, and sentiment breakdown across text segments',
    color: 'cyan',
    features: ['Emotion Detection', 'Confidence Scoring', 'Key Drivers'],
  },
  {
    id: 'trends',
    icon: '📈',
    name: 'Trend Detection',
    description: 'Identify popular topics, emerging trends, and topic clusters from online content',
    color: 'purple',
    features: ['Topic Discovery', 'Momentum Tracking', 'Cluster Analysis'],
  },
  {
    id: 'fakenews',
    icon: '🛡️',
    name: 'Fake News Detection',
    description: 'Credibility assessment with red flag identification and source reliability analysis',
    color: 'amber',
    features: ['Credibility Score', 'Red Flag Detection', 'Fact Indicators'],
  },
  {
    id: 'opinions',
    icon: '💬',
    name: 'Opinion Summarization',
    description: 'Map diverse viewpoints, find consensus points, and summarize public discussions',
    color: 'emerald',
    features: ['Viewpoint Clustering', 'Consensus Mapping', 'Quote Extraction'],
  },
];

export default function Dashboard({ onNavigate }) {
  return (
    <div className="dashboard" id="dashboard-view">
      <div className="dashboard-hero">
        <div className="hero-glow" />
        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            <span>Multi-Agent AI Platform</span>
          </div>
          <h1 className="hero-title">
            Social Media
            <br />
            <span className="hero-gradient">Intelligence Hub</span>
          </h1>
          <p className="hero-description">
            Harness the power of 4 specialized AI agents to analyze sentiment, detect trends,
            evaluate credibility, and summarize opinions from any social media content.
          </p>
        </div>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-number">4</div>
          <div className="stat-label">AI Agents</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">⚡</div>
          <div className="stat-label">Groq-Powered</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">∞</div>
          <div className="stat-label">Analyses</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">&lt;3s</div>
          <div className="stat-label">Response Time</div>
        </div>
      </div>

      <div className="dashboard-agents stagger-children">
        {agents.map((agent) => (
          <button
            key={agent.id}
            className={`agent-card agent-card-${agent.color}`}
            id={`agent-card-${agent.id}`}
            onClick={() => onNavigate(agent.id)}
          >
            <div className="agent-card-header">
              <span className="agent-icon">{agent.icon}</span>
              <span className="agent-arrow">→</span>
            </div>
            <h3 className="agent-name">{agent.name}</h3>
            <p className="agent-description">{agent.description}</p>
            <div className="agent-features">
              {agent.features.map((f) => (
                <span key={f} className="agent-feature">{f}</span>
              ))}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

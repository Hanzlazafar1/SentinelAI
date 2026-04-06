import './LoadingState.css';

export default function LoadingState({ message = 'Analyzing content...' }) {
  return (
    <div className="loading-state" id="loading-state">
      <div className="loading-card">
        <div className="loading-orb">
          <div className="orb-ring ring-1" />
          <div className="orb-ring ring-2" />
          <div className="orb-ring ring-3" />
          <div className="orb-core" />
        </div>
        <div className="loading-text">
          <h3 className="loading-title">{message}</h3>
          <p className="loading-subtitle">AI agents are processing your content</p>
        </div>
        <div className="loading-steps">
          <div className="loading-step active">
            <span className="step-dot" />
            <span>Parsing content</span>
          </div>
          <div className="loading-step active delay-1">
            <span className="step-dot" />
            <span>Running AI agents</span>
          </div>
          <div className="loading-step active delay-2">
            <span className="step-dot" />
            <span>Generating insights</span>
          </div>
        </div>
      </div>
    </div>
  );
}

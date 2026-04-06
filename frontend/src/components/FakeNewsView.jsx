import './ResultViews.css';
import InputPanel from './InputPanel';
import LoadingState from './LoadingState';
import { useAnalysis } from '../hooks/useAnalysis';

const verdictConfig = {
  likely_real: { label: 'LIKELY REAL', color: '#10b981', bg: 'rgba(16, 185, 129, 0.1)' },
  uncertain: { label: 'UNCERTAIN', color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.1)' },
  likely_fake: { label: 'LIKELY FAKE', color: '#ef4444', bg: 'rgba(239, 68, 68, 0.1)' },
};

const severityColors = {
  low: '#f59e0b',
  medium: '#f97316',
  high: '#ef4444',
};

export default function FakeNewsView() {
  const { loading, error, result, analyze, reset } = useAnalysis();
  const data = result?.fakenews;

  const getScoreColor = (score) => {
    if (score >= 70) return '#10b981';
    if (score >= 40) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div className="view-container" id="fakenews-view">
      <div className="view-header">
        <div className="view-icon-wrapper view-icon-amber">🛡️</div>
        <div>
          <h1 className="view-title">Fake News Detection</h1>
          <p className="view-subtitle">Credibility assessment and misinformation detection</p>
        </div>
      </div>

      <InputPanel onAnalyze={analyze} loading={loading} analysisType="fakenews" />

      {loading && <LoadingState message="Evaluating credibility..." />}

      {error && (
        <div className="error-banner">
          <span className="error-icon">⚠️</span>
          <span>{error}</span>
          <button onClick={reset} className="error-dismiss">Dismiss</button>
        </div>
      )}

      {data && (
        <div className="results-area stagger-children">
          {/* Credibility Score */}
          <div className="result-card result-card-highlight">
            <div className="result-card-header">
              <h3 className="card-title">Credibility Assessment</h3>
              {data.verdict && (
                <span
                  className="verdict-badge"
                  style={{
                    color: verdictConfig[data.verdict]?.color || '#8892a8',
                    background: verdictConfig[data.verdict]?.bg || 'transparent',
                  }}
                >
                  {verdictConfig[data.verdict]?.label || data.verdict}
                </span>
              )}
            </div>

            <div className="score-ring-container">
              <div className="score-ring">
                <svg viewBox="0 0 120 120" className="ring-svg">
                  <circle cx="60" cy="60" r="52" className="ring-bg" />
                  <circle
                    cx="60" cy="60" r="52"
                    className="ring-fill"
                    style={{
                      stroke: getScoreColor(data.credibility_score || 0),
                      strokeDasharray: `${((data.credibility_score || 0) / 100) * 327} 327`,
                    }}
                  />
                </svg>
                <div className="score-value" style={{ color: getScoreColor(data.credibility_score || 0) }}>
                  {data.credibility_score ?? 0}
                </div>
                <div className="score-label">/ 100</div>
              </div>
            </div>

            {data.reasoning && <p className="result-summary">{data.reasoning}</p>}
            {data.recommendation && (
              <div className="recommendation-box">
                <span className="rec-icon">💡</span>
                <span>{data.recommendation}</span>
              </div>
            )}
          </div>

          {/* Red Flags */}
          {data.red_flags && data.red_flags.length > 0 && (
            <div className="result-card">
              <h3 className="card-title">
                <span className="title-dot" style={{ background: '#ef4444' }} />
                Red Flags Detected
              </h3>
              <div className="flags-list">
                {data.red_flags.map((flag, i) => (
                  <div key={i} className="flag-item">
                    <div className="flag-header">
                      <span className="flag-name">{flag.flag}</span>
                      <span
                        className="flag-severity"
                        style={{ color: severityColors[flag.severity] || '#8892a8' }}
                      >
                        {flag.severity?.toUpperCase()}
                      </span>
                    </div>
                    {flag.explanation && (
                      <p className="flag-explanation">{flag.explanation}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Supporting Indicators */}
          {data.supporting_indicators && data.supporting_indicators.length > 0 && (
            <div className="result-card">
              <h3 className="card-title">
                <span className="title-dot" style={{ background: '#10b981' }} />
                Supporting Indicators
              </h3>
              <div className="indicators-list">
                {data.supporting_indicators.map((ind, i) => (
                  <div key={i} className="indicator-item">
                    <span className="indicator-check">✓</span>
                    <span>{ind}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

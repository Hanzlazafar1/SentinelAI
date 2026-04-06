import './ResultViews.css';
import InputPanel from './InputPanel';
import LoadingState from './LoadingState';
import { useAnalysis } from '../hooks/useAnalysis';

const emotionColors = {
  joy: '#22d3ee',
  anger: '#ef4444',
  fear: '#f59e0b',
  sadness: '#3b82f6',
  surprise: '#a855f7',
  disgust: '#f43f5e',
  trust: '#10b981',
  anticipation: '#06b6d4',
};

const sentimentColors = {
  positive: '#10b981',
  negative: '#ef4444',
  neutral: '#f59e0b',
  mixed: '#a855f7',
};

export default function SentimentView() {
  const { loading, error, result, analyze, reset } = useAnalysis();
  const data = result?.sentiment;

  return (
    <div className="view-container" id="sentiment-view">
      <div className="view-header">
        <div className="view-icon-wrapper view-icon-cyan">🎭</div>
        <div>
          <h1 className="view-title">Sentiment Analysis</h1>
          <p className="view-subtitle">Deep emotion detection and sentiment scoring</p>
        </div>
      </div>

      <InputPanel onAnalyze={analyze} loading={loading} analysisType="sentiment" />

      {loading && <LoadingState message="Analyzing sentiment..." />}

      {error && (
        <div className="error-banner">
          <span className="error-icon">⚠️</span>
          <span>{error}</span>
          <button onClick={reset} className="error-dismiss">Dismiss</button>
        </div>
      )}

      {data && (
        <div className="results-area stagger-children">
          {/* Overall Sentiment */}
          <div className="result-card result-card-highlight">
            <div className="result-card-header">
              <h3 className="card-title">Overall Sentiment</h3>
              <span
                className="sentiment-badge"
                style={{ background: sentimentColors[data.overall_sentiment] || '#5a6478' }}
              >
                {data.overall_sentiment?.toUpperCase()}
              </span>
            </div>
            <div className="confidence-section">
              <div className="confidence-label">
                <span>Confidence</span>
                <span className="confidence-value">{Math.round((data.confidence || 0) * 100)}%</span>
              </div>
              <div className="confidence-bar">
                <div
                  className="confidence-fill"
                  style={{
                    width: `${(data.confidence || 0) * 100}%`,
                    background: sentimentColors[data.overall_sentiment] || '#00d4ff',
                    animation: 'progress-fill 1s ease-out forwards'
                  }}
                />
              </div>
            </div>
            {data.summary && <p className="result-summary">{data.summary}</p>}
          </div>

          {/* Emotions */}
          {data.emotions && data.emotions.length > 0 && (
            <div className="result-card">
              <h3 className="card-title">Emotion Breakdown</h3>
              <div className="emotions-grid">
                {data.emotions.map((em, i) => (
                  <div key={i} className="emotion-item">
                    <div className="emotion-header">
                      <span className="emotion-name">{em.emotion}</span>
                      <span className="emotion-score">{Math.round((em.score || 0) * 100)}%</span>
                    </div>
                    <div className="emotion-bar">
                      <div
                        className="emotion-fill"
                        style={{
                          width: `${(em.score || 0) * 100}%`,
                          background: emotionColors[em.emotion] || '#00d4ff',
                          animationDelay: `${i * 0.1}s`
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Sentence Breakdown */}
          {data.sentence_breakdown && data.sentence_breakdown.length > 0 && (
            <div className="result-card">
              <h3 className="card-title">Sentence-Level Analysis</h3>
              <div className="sentence-list">
                {data.sentence_breakdown.map((s, i) => (
                  <div key={i} className="sentence-item">
                    <div className="sentence-text">"{s.sentence}"</div>
                    <div className="sentence-meta">
                      <span
                        className="sentence-sentiment"
                        style={{ color: sentimentColors[s.sentiment] || '#8892a8' }}
                      >
                        {s.sentiment}
                      </span>
                      <span className="sentence-confidence">
                        {Math.round((s.confidence || 0) * 100)}% conf.
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Key Drivers */}
          {data.key_drivers && data.key_drivers.length > 0 && (
            <div className="result-card">
              <h3 className="card-title">Key Sentiment Drivers</h3>
              <div className="tags-list">
                {data.key_drivers.map((d, i) => (
                  <span key={i} className="tag tag-cyan">{d}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

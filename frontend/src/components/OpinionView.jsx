import './ResultViews.css';
import InputPanel from './InputPanel';
import LoadingState from './LoadingState';
import { useAnalysis } from '../hooks/useAnalysis';

const stanceConfig = {
  for: { color: '#10b981', bg: 'rgba(16, 185, 129, 0.1)', icon: '👍' },
  against: { color: '#ef4444', bg: 'rgba(239, 68, 68, 0.1)', icon: '👎' },
  neutral: { color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.1)', icon: '🤝' },
};

export default function OpinionView() {
  const { loading, error, result, analyze, reset } = useAnalysis();
  const data = result?.opinions;

  return (
    <div className="view-container" id="opinions-view">
      <div className="view-header">
        <div className="view-icon-wrapper view-icon-emerald">💬</div>
        <div>
          <h1 className="view-title">Opinion Summarization</h1>
          <p className="view-subtitle">Map diverse viewpoints and identify consensus</p>
        </div>
      </div>

      <InputPanel onAnalyze={analyze} loading={loading} analysisType="opinions" />

      {loading && <LoadingState message="Summarizing opinions..." />}

      {error && (
        <div className="error-banner">
          <span className="error-icon">⚠️</span>
          <span>{error}</span>
          <button onClick={reset} className="error-dismiss">Dismiss</button>
        </div>
      )}

      {data && (
        <div className="results-area stagger-children">
          {/* Overview */}
          <div className="result-card result-card-highlight">
            <div className="result-card-header">
              <h3 className="card-title">Opinion Landscape</h3>
              {data.overall_sentiment && (
                <span className="opinion-sentiment-badge">
                  {data.overall_sentiment.replace(/_/g, ' ')}
                </span>
              )}
            </div>
            {data.summary && <p className="result-summary">{data.summary}</p>}
          </div>

          {/* Opinion Clusters */}
          {data.opinion_clusters && data.opinion_clusters.length > 0 && (
            <div className="result-card">
              <h3 className="card-title">Viewpoint Clusters</h3>
              
              {/* Distribution Bar */}
              <div className="opinion-distribution">
                {data.opinion_clusters.map((cluster, i) => {
                  const conf = stanceConfig[cluster.stance] || stanceConfig.neutral;
                  return (
                    <div
                      key={i}
                      className="distribution-segment"
                      style={{
                        width: `${cluster.percentage || 0}%`,
                        background: conf.color,
                      }}
                      title={`${cluster.stance}: ${cluster.percentage}%`}
                    />
                  );
                })}
              </div>
              <div className="distribution-legend">
                {data.opinion_clusters.map((cluster, i) => {
                  const conf = stanceConfig[cluster.stance] || stanceConfig.neutral;
                  return (
                    <span key={i} className="legend-item">
                      <span className="legend-dot" style={{ background: conf.color }} />
                      <span>{cluster.stance} ({Math.round(cluster.percentage || 0)}%)</span>
                    </span>
                  );
                })}
              </div>

              {/* Cluster Details */}
              <div className="clusters-detail-list">
                {data.opinion_clusters.map((cluster, i) => {
                  const conf = stanceConfig[cluster.stance] || stanceConfig.neutral;
                  return (
                    <div
                      key={i}
                      className="opinion-cluster-card"
                      style={{ borderLeftColor: conf.color }}
                    >
                      <div className="cluster-card-header">
                        <span className="cluster-icon">{conf.icon}</span>
                        <span className="cluster-stance" style={{ color: conf.color }}>
                          {cluster.stance?.toUpperCase()}
                        </span>
                        <span className="cluster-pct">{Math.round(cluster.percentage || 0)}%</span>
                      </div>

                      {cluster.key_arguments && cluster.key_arguments.length > 0 && (
                        <div className="cluster-section">
                          <h5 className="cluster-section-title">Key Arguments</h5>
                          <ul className="cluster-arguments">
                            {cluster.key_arguments.map((arg, j) => (
                              <li key={j}>{arg}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {cluster.representative_quotes && cluster.representative_quotes.length > 0 && (
                        <div className="cluster-section">
                          <h5 className="cluster-section-title">Representative Quotes</h5>
                          <div className="cluster-quotes">
                            {cluster.representative_quotes.map((q, j) => (
                              <blockquote key={j} className="cluster-quote">"{q}"</blockquote>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Consensus & Controversies */}
          <div className="result-grid-2">
            {data.consensus_points && data.consensus_points.length > 0 && (
              <div className="result-card">
                <h3 className="card-title">
                  <span className="title-dot" style={{ background: '#10b981' }} />
                  Consensus Points
                </h3>
                <div className="points-list">
                  {data.consensus_points.map((p, i) => (
                    <div key={i} className="point-item point-consensus">
                      <span className="point-icon">✓</span>
                      <span>{p}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {data.controversies && data.controversies.length > 0 && (
              <div className="result-card">
                <h3 className="card-title">
                  <span className="title-dot" style={{ background: '#f59e0b' }} />
                  Controversies
                </h3>
                <div className="points-list">
                  {data.controversies.map((c, i) => (
                    <div key={i} className="point-item point-controversy">
                      <span className="point-icon">⚡</span>
                      <span>{c}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

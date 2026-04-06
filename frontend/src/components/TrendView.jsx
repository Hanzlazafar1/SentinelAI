import './ResultViews.css';
import InputPanel from './InputPanel';
import LoadingState from './LoadingState';
import { useAnalysis } from '../hooks/useAnalysis';

const momentumIcons = {
  rising: '🔺',
  stable: '➡️',
  declining: '🔻',
};

const momentumColors = {
  rising: '#10b981',
  stable: '#f59e0b',
  declining: '#ef4444',
};

export default function TrendView() {
  const { loading, error, result, analyze, reset } = useAnalysis();
  const data = result?.trends;

  return (
    <div className="view-container" id="trends-view">
      <div className="view-header">
        <div className="view-icon-wrapper view-icon-purple">📈</div>
        <div>
          <h1 className="view-title">Trend Detection</h1>
          <p className="view-subtitle">Identify popular topics and emerging trends</p>
        </div>
      </div>

      <InputPanel onAnalyze={analyze} loading={loading} analysisType="trends" />

      {loading && <LoadingState message="Detecting trends..." />}

      {error && (
        <div className="error-banner">
          <span className="error-icon">⚠️</span>
          <span>{error}</span>
          <button onClick={reset} className="error-dismiss">Dismiss</button>
        </div>
      )}

      {data && (
        <div className="results-area stagger-children">
          {/* Trending Topics */}
          {data.trending_topics && data.trending_topics.length > 0 && (
            <div className="result-card result-card-highlight">
              <h3 className="card-title">Trending Topics</h3>
              {data.summary && <p className="result-summary">{data.summary}</p>}
              <div className="topics-list">
                {data.trending_topics.map((topic, i) => (
                  <div key={i} className="topic-item">
                    <div className="topic-rank">#{i + 1}</div>
                    <div className="topic-details">
                      <div className="topic-header">
                        <span className="topic-name">{topic.topic}</span>
                        <span
                          className="topic-momentum"
                          style={{ color: momentumColors[topic.momentum] || '#8892a8' }}
                        >
                          {momentumIcons[topic.momentum] || ''} {topic.momentum}
                        </span>
                      </div>
                      <div className="topic-bar">
                        <div
                          className="topic-fill"
                          style={{
                            width: `${(topic.relevance_score || 0) * 100}%`,
                            animationDelay: `${i * 0.1}s`
                          }}
                        />
                      </div>
                      <div className="topic-meta">
                        <span>Relevance: {Math.round((topic.relevance_score || 0) * 100)}%</span>
                        {topic.mention_count > 0 && <span>~{topic.mention_count} mentions</span>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Emerging & Declining */}
          <div className="result-grid-2">
            {data.emerging_trends && data.emerging_trends.length > 0 && (
              <div className="result-card">
                <h3 className="card-title">
                  <span className="title-dot" style={{ background: '#10b981' }} />
                  Emerging Trends
                </h3>
                <div className="trend-items">
                  {data.emerging_trends.map((t, i) => (
                    <div key={i} className="trend-item trend-rising">
                      <span className="trend-arrow">↗</span>
                      <span>{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {data.declining_trends && data.declining_trends.length > 0 && (
              <div className="result-card">
                <h3 className="card-title">
                  <span className="title-dot" style={{ background: '#ef4444' }} />
                  Declining Trends
                </h3>
                <div className="trend-items">
                  {data.declining_trends.map((t, i) => (
                    <div key={i} className="trend-item trend-declining">
                      <span className="trend-arrow">↘</span>
                      <span>{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Topic Clusters */}
          {data.topic_clusters && data.topic_clusters.length > 0 && (
            <div className="result-card">
              <h3 className="card-title">Topic Clusters</h3>
              <div className="clusters-grid">
                {data.topic_clusters.map((cluster, i) => (
                  <div key={i} className="cluster-item">
                    <h4 className="cluster-name">{cluster.cluster_name}</h4>
                    <div className="tags-list">
                      {cluster.topics.map((t, j) => (
                        <span key={j} className="tag tag-purple">{t}</span>
                      ))}
                    </div>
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

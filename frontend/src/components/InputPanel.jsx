import './InputPanel.css';
import { useState } from 'react';

const SAMPLE_TEXTS = {
  social_media: `Just saw the new AI features rolled out by Tech Corp — honestly blown away! 🤯 The voice assistant actually understands context now. But some users are reporting privacy concerns with the always-on microphone. #TechCorpAI #Privacy

@user_jane: I've been using it for a week and it's incredible. Productivity up 200%. Best update this year!

@skeptic_dave: Am I the only one worried about data collection? They literally record everything. No thanks. 🚫

@neutral_bob: It's good tech but the privacy policy needs work. I'd rate it 7/10 overall.

@angry_mom: My kids' data is being stored on their servers without clear consent. This is NOT okay! Filing a complaint.

@tech_reviewer: After thorough testing — the AI is impressive but not without flaws. Occasionally misinterprets sarcasm. The trend toward ambient computing is clear though. Major players will follow suit.`,

  news_article: `BREAKING: Scientists at the Global Research Institute have discovered a revolutionary new compound that can reverse aging by up to 20 years. The miracle drug, tested on just 3 volunteers over 2 weeks, showed "unprecedented results" according to Dr. Smith, who declined to share the full study data. 

"This will change humanity forever," said an anonymous source close to the project. Major pharmaceutical companies have already expressed interest, with stocks surging 500% overnight.

Critics point out that no peer-reviewed paper has been published, and the institute's website was registered only last month. The FDA has not commented on the claims.`,

  public_discussion: `Topic: Should remote work become the permanent standard?

Post 1: Remote work saved my career. As a parent of three, the flexibility is non-negotiable. Companies reporting higher productivity should make this permanent. #RemoteWorkForever

Post 2: I disagree. Our team's creativity has plummeted since going remote. Spontaneous brainstorming sessions are irreplaceable. We need offices.

Post 3: Hybrid is the answer. 3 days remote, 2 in office. Best of both worlds. My company adopted this and satisfaction scores are through the roof.

Post 4: Remote work is great for experienced employees but terrible for juniors. How do you learn company culture through a screen?

Post 5: The environmental benefits alone justify remote work. Fewer commuters = less pollution. It's a climate imperative.

Post 6: Let's be honest — most managers pushing for return-to-office just want to justify their expensive leases. Follow the money.`
};

export default function InputPanel({ onAnalyze, loading, analysisType }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim().length >= 10) {
      onAnalyze(text, analysisType);
    }
  };

  const loadSample = (key) => {
    setText(SAMPLE_TEXTS[key]);
  };

  const typeLabels = {
    sentiment: 'Sentiment Analysis',
    trends: 'Trend Detection',
    fakenews: 'Fake News Detection',
    opinions: 'Opinion Summarization',
    all: 'Full Analysis'
  };

  const typeIcons = {
    sentiment: '🎭',
    trends: '📈',
    fakenews: '🛡️',
    opinions: '💬',
    all: '◈'
  };

  return (
    <div className="input-panel" id="input-panel">
      <div className="input-header">
        <div className="input-badge">
          <span className="badge-icon">{typeIcons[analysisType] || '◈'}</span>
          <span>{typeLabels[analysisType] || 'Analysis'}</span>
        </div>
        <h2 className="input-title">Paste Content to Analyze</h2>
        <p className="input-subtitle">
          Enter social media posts, news articles, or discussion threads for AI-powered analysis
        </p>
      </div>

      <div className="sample-buttons">
        <span className="sample-label">Quick samples:</span>
        <button className="sample-btn" onClick={() => loadSample('social_media')} type="button">
          📱 Social Media
        </button>
        <button className="sample-btn" onClick={() => loadSample('news_article')} type="button">
          📰 News Article
        </button>
        <button className="sample-btn" onClick={() => loadSample('public_discussion')} type="button">
          💬 Discussion
        </button>
      </div>

      <form onSubmit={handleSubmit} className="input-form">
        <div className="textarea-wrapper">
          <textarea
            id="analysis-input"
            className="input-textarea"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste your social media content, news article, or discussion thread here..."
            rows={10}
            required
            minLength={10}
          />
          <div className="char-count">
            <span className={text.length < 10 ? 'count-warning' : 'count-ok'}>
              {text.length}
            </span>
            <span className="count-separator">/</span>
            <span>min 10 characters</span>
          </div>
        </div>

        <button
          id="analyze-button"
          type="submit"
          className={`analyze-btn ${loading ? 'loading' : ''}`}
          disabled={loading || text.trim().length < 10}
        >
          {loading ? (
            <>
              <span className="btn-spinner" />
              <span>Analyzing with AI...</span>
            </>
          ) : (
            <>
              <span className="btn-icon">⚡</span>
              <span>Run {typeLabels[analysisType]}</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}

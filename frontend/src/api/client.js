const API_BASE = 'http://localhost:8000/api/analyze';

async function request(endpoint, text) {
  const response = await fetch(`${API_BASE}/${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, analysis_type: endpoint }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: 'Network error' }));
    throw new Error(error.detail || `Request failed: ${response.status}`);
  }

  return response.json();
}

export async function analyzeSentiment(text) {
  return request('sentiment', text);
}

export async function analyzeTrends(text) {
  return request('trends', text);
}

export async function analyzeFakeNews(text) {
  return request('fakenews', text);
}

export async function analyzeOpinions(text) {
  return request('opinions', text);
}

export async function analyzeAll(text) {
  return request('all', text);
}

export async function checkHealth() {
  const response = await fetch('http://localhost:8000/health');
  return response.json();
}

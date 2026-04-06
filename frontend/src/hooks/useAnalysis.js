import { useState, useCallback } from 'react';
import { analyzeSentiment, analyzeTrends, analyzeFakeNews, analyzeOpinions, analyzeAll } from '../api/client';

const analyzeFns = {
  sentiment: analyzeSentiment,
  trends: analyzeTrends,
  fakenews: analyzeFakeNews,
  opinions: analyzeOpinions,
  all: analyzeAll,
};

export function useAnalysis() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const analyze = useCallback(async (text, type = 'all') => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const fn = analyzeFns[type] || analyzeAll;
      const data = await fn(text);
      setResult(data);
      return data;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setResult(null);
    setError(null);
  }, []);

  return { loading, error, result, analyze, reset };
}

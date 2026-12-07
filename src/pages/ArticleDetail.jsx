import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';

export default function ArticleDetail() {
  const { id } = useParams(); // 1. Reads :id from URL (/articles/2 -> "2")
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [synthese, setSynthese] = useState(null);
  const [loadingAI, setLoadingAI] = useState(false);
  const [error, setError] = useState('');

  const handleResumer = async () => {
    try {
      setError('');
      setLoadingAI(true);
      const res = await api.post('/ai/summarize', {
        titre: article.titre,
        contenu: article.contenu
      });
      setSynthese(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to summarize this article.');
    } finally {
      setLoadingAI(false);
    }
  };

  useEffect(() => {
    async function fetchOne() {
      try {
        const res = await api.get(`/articles/${id}`); // 2. Targeted GET request
        setArticle(res.data);
      } finally {
        setLoading(false);
      }
    }
    fetchOne();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!article) return <p>Article not found.</p>;
  return (
    <article style={{ background: 'white', padding: '24px', borderRadius: '12px' }}>
      <span className="badge">{article.categorie}</span>
      <h1>{article.titre}</h1>
      <p>{article.contenu}</p>
      <button type="button" className="btn-primary" onClick={handleResumer}
        disabled={loadingAI} style={{ background: '#15803d', marginTop: '16px' }}>
        {loadingAI ? 'Analyzing...' : 'Summarize in 3 key points'}
      </button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {synthese && (
        <div style={{ marginTop: '16px', background: '#dcfce7', padding: '16px',
          borderRadius: '8px' }}>
          <strong>Estimated reading time: {synthese.tempsLecture} minute(s)</strong>
          <ul>
            {synthese.points.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </div>
      )}
      <Link to="/articles">&larr; Back to list</Link>
    </article>
  );
}
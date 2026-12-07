import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function ArticleList() {
  // 1. Declare the state triptych (always initialize articles with [])
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 2. Trigger HTTP GET on component mount ([] = run once)
  useEffect(() => {
    async function fetchArticles() {
      try {
        setLoading(true);
        const res = await api.get('/articles');
        setArticles(res.data); // Axios places the JSON payload in res.data
      } catch (err) {
        setError('Unable to reach the Express server (port 5000).');
      } finally {
        setLoading(false); // Always stops loading indicator
      }
    }
    fetchArticles();
  }, []);

  // 3. Render guards before iterating with articles.map()
  if (loading) return <p>Loading articles from Express...</p>;
  if (error) return <div style={{ color: 'red' }}>Error: {error}</div>;

  // 4. Main grid once data has arrived
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px'
      }}>
        <h2>Article Catalog ({articles.length})</h2>
        <Link to="/nouveau" className="btn-primary">+ New Article</Link>
      </div>
      <div className="card-grid">
        {articles.map((article) => (
          <div key={article.id} className="card">
            <span className="badge">{article.categorie}</span>
            <h3>{article.titre}</h3>
            <p>{article.contenu}</p>
            {/* Dynamic link matching /articles/:id */}
            <Link to={`/articles/${article.id}`}>Read detail &rarr;</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
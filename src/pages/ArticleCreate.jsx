import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function ArticleCreate() {
  const [titre, setTitre] = useState('');
  const [categorie, setCategorie] = useState('Architecture');
  const [contenu, setContenu] = useState('');
  const [error, setError] = useState('');
  const [loadingAI, setLoadingAI] = useState(false);
  const navigate = useNavigate();

  const handleGenererIA = async () => {
    if (!titre.trim()) {
      setError('Enter a title before generating a draft.');
      return;
    }
    try {
      setError('');
      setLoadingAI(true);
      const res = await api.post('/ai/draft', { titre });
      setContenu(res.data.brouillon);
    } catch (err) {
      setError(err.response?.data?.message || 'Gemini assistant error.');
    } finally {
      setLoadingAI(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!titre.trim() || !contenu.trim()) return;
    try {
      setError('');
      await api.post('/articles', { titre, categorie, contenu });
      navigate('/articles');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to publish the article.');
    }
  };

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', background: 'white',
      padding: '24px', borderRadius: '12px' }}>
      <h2>Publish a new article</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '14px' }}>
          <label htmlFor="titre">Title</label>
          <input
            id="titre"
            value={titre}
            onChange={(e) => setTitre(e.target.value)}
            required
            style={{ width: '100%', marginTop: '6px' }}
          />
        </div>
        <div style={{ marginBottom: '14px' }}>
          <label htmlFor="categorie">Category</label>
          <select
            id="categorie"
            value={categorie}
            onChange={(e) => setCategorie(e.target.value)}
            style={{ width: '100%', marginTop: '6px' }}
          >
            <option>Architecture</option>
            <option>React</option>
            <option>Express</option>
            <option>MongoDB</option>
          </select>
        </div>
        <div style={{ marginBottom: '14px' }}>
          <label htmlFor="contenu">Content</label>
          <textarea
            id="contenu"
            value={contenu}
            onChange={(e) => setContenu(e.target.value)}
            required
            rows="6"
            style={{ width: '100%', marginTop: '6px' }}
          />
        </div>
        <button type="button" className="btn-primary" onClick={handleGenererIA}
          disabled={loadingAI} style={{ background: '#7c3aed', marginRight: '10px' }}>
          {loadingAI ? 'Generating with Gemini...' : 'Generate draft (Gemini)'}
        </button>
        <button type="submit" className="btn-primary">Publish</button>
      </form>
    </div>
  );
}

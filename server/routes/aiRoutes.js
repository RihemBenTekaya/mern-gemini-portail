import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { genererBrouillon, resumerArticle } from '../services/geminiService.js';

const router = express.Router();

router.post('/draft', protect, async (req, res) => {
  const { titre } = req.body;
  if (!titre || titre.trim().length < 3) {
    return res.status(400).json({ message: 'Title required (minimum 3 characters).' });
  }
  try {
    const brouillon = await genererBrouillon(titre.trim());
    res.status(200).json({ brouillon });
  } catch {
    res.status(502).json({ message: 'Gemini generation error.' });
  }
});

router.post('/summarize', async (req, res) => {
  const { titre, contenu } = req.body;
  if (!contenu || contenu.trim().length < 30) {
    return res.status(400).json({ message: 'Content is too short to summarize.' });
  }
  try {
    const synthese = await resumerArticle(titre || 'MERN Article', contenu.trim());
    res.status(200).json(synthese);
  } catch {
    res.status(502).json({ message: 'Gemini summarization error.' });
  }
});

export default router;

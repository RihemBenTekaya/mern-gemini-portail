import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import authRoutes from './routes/authRoutes.js';
import aiRoutes from './routes/aiRoutes.js';
import { protect } from './middleware/authMiddleware.js';

const app = express();
const allowedOrigins = (process.env.CORS_ORIGINS || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim());
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    callback(new Error('Blocked origin by CORS_ORIGINS'));
  }
}));
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/ai', aiRoutes);

const articles = [];
const articleSchema = new mongoose.Schema({
  titre: { type: String, required: true },
  categorie: String,
  contenu: { type: String, required: true }
}, { timestamps: true });
const Article = mongoose.models.Article || mongoose.model('Article', articleSchema);

if (process.env.MONGO_URI) {
  mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB connected'))
    .catch((error) => console.error('MongoDB connection error:', error.message));
}

app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    database: process.env.MONGO_URI
      ? (mongoose.connection.readyState === 1 ? 'connected' : 'connecting')
      : 'memory-demo',
    uptimeSeconds: Math.floor(process.uptime())
  });
});

// 2. REST routes exposed: GET /api/articles, GET /api/articles/:id, POST /api/articles
app.get('/api/articles', async (req, res) => {
  const result = process.env.MONGO_URI
    ? await Article.find().sort({ createdAt: -1 })
    : articles;
  res.status(200).json(result);
});
app.get('/api/articles/:id', async (req, res) => {
  try {
    const article = process.env.MONGO_URI
      ? await Article.findById(req.params.id)
      : articles.find((item) => item.id === Number(req.params.id));
    res.status(article ? 200 : 404).json(article);
  } catch {
    res.status(404).json({ message: 'Article not found.' });
  }
});
app.post('/api/articles', protect, async (req, res) => {
  const article = process.env.MONGO_URI
    ? await Article.create(req.body)
    : { id: articles.length + 1, ...req.body };
  if (!process.env.MONGO_URI) articles.push(article);
  res.status(201).json(article);
});

const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`Express server running on http://localhost:${port}`);
});
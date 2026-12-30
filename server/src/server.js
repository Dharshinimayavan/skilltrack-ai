import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import { connectDB } from './config/db.js';
import authRoutes from './routes/auth.js';
import apiRoutes from './routes/api.js';

if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET is required');
const app = express();
app.use(cors({ origin: process.env.CLIENT_URL }), express.json({ limit: '50kb' }));
app.use('/api/auth', rateLimit({ windowMs: 15 * 60 * 1000, limit: 50 }), authRoutes);
app.use('/api', apiRoutes);
app.use((err, req, res, next) => {
  const status = err.code === 11000 ? 409 : ['ValidationError', 'CastError'].includes(err.name) ? 400 : err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({ success: false, message: status === 409 ? 'That already exists' : status === 500 ? 'Server error' : err.message });
});
await connectDB();
app.listen(process.env.PORT || 5000, () => console.log('API running'));

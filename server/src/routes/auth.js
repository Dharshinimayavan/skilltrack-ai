import { Router } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../models/index.js';
import { auth } from '../middleware/auth.js';
const router = Router();
const token = (u) => jwt.sign({ id: u.id }, process.env.JWT_SECRET, { expiresIn: '7d' });
const bad = (res, message, code = 400) => res.status(code).json({ success: false, message });
const strong = (p) => typeof p === 'string' && p.length >= 8 && p.length <= 72;

router.post('/register', async (req, res) => {
  const { name, email, password, confirmPassword, education, occupation } = req.body || {};
  if (!name || !/^\S+@\S+\.\S+$/.test(email)) return bad(res, 'Enter a name and a valid email');
  if (!strong(password)) return bad(res, 'Password must be 8-72 characters');
  if (password !== confirmPassword) return bad(res, 'Passwords do not match');
  const u = await User.create({ name, email, education, occupation, password: await bcrypt.hash(password, 12) });
  res.status(201).json({ success: true, data: { token: token(u), name: u.name } });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body || {};
  const u = await User.findOne({ email: String(email).toLowerCase() }).select('+password');
  if (!u || !await bcrypt.compare(String(password), u.password)) return bad(res, 'Invalid email or password', 401);
  res.json({ success: true, data: { token: token(u), name: u.name } });
});

router.put('/password', auth, async (req, res) => {
  const { currentPassword, newPassword } = req.body || {};
  const u = await User.findById(req.userId).select('+password');
  if (!u || !await bcrypt.compare(String(currentPassword), u.password)) return bad(res, 'Current password is wrong');
  if (!strong(newPassword)) return bad(res, 'Password must be 8-72 characters');
  u.password = await bcrypt.hash(newPassword, 12);
  await u.save();
  res.json({ success: true, message: 'Password changed' });
});
export default router;

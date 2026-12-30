import { Router } from 'express';
import * as M from '../models/index.js';
import { auth } from '../middleware/auth.js';
import { CAREERS } from '../services/careers.js';
import { analyze, match, recommend } from '../services/engine.js';
import { feedback } from '../services/ai.js';
const router = Router();
const MDN = 'https://developer.mozilla.org/en-US/docs/Web/';
const DOCS = { HTML: MDN + 'HTML', CSS: MDN + 'CSS', JavaScript: MDN + 'JavaScript', React: 'https://react.dev/learn', 'Node.js': 'https://nodejs.org/en/learn', 'Express.js': 'https://expressjs.com', Python: 'https://docs.python.org/3/tutorial/', Java: 'https://dev.java/learn/', MongoDB: 'https://www.mongodb.com/docs/manual/', MySQL: 'https://dev.mysql.com/doc/', Git: 'https://git-scm.com/doc', Docker: 'https://docs.docker.com/get-started/' };
router.use(auth);
const ok = (res, data) => res.json({ success: true, data });
const fail = (res, code, message) => res.status(code).json({ success: false, message });
const pick = (body = {}, keys) => Object.fromEntries(keys.filter((k) => body[k] !== undefined).map((k) => [k, body[k]]));
const log = (user, type, detail) => M.Progress.create({ user, type, detail });
const PROFILE = ['name', 'education', 'occupation', 'college', 'degree', 'specialization', 'year', 'experience', 'careerGoal', 'interests', 'theme', 'notifications'];
const SKILL = ['name', 'category', 'level'];
const load = (id) => Promise.all([M.User.findById(id), M.Skill.find({ user: id }).lean()]);

router.get('/profile', async (req, res) => ok(res, await M.User.findById(req.userId)));
router.put('/profile', async (req, res) => ok(res, await M.User.findByIdAndUpdate(req.userId, pick(req.body, PROFILE), { new: true, runValidators: true })));

router.get('/skills', async (req, res) => ok(res, await M.Skill.find({ user: req.userId })));
router.post('/skills', async (req, res) => {
  const s = await M.Skill.create({ ...pick(req.body, SKILL), user: req.userId });
  await log(req.userId, 'skill_added', s.name);
  ok(res, s);
});
router.put('/skills/:id', async (req, res) => {
  const old = await M.Skill.findOne({ _id: req.params.id, user: req.userId });
  const before = old?.level;
  const s = await M.Skill.findOneAndUpdate({ _id: req.params.id, user: req.userId }, pick(req.body, SKILL), { new: true, runValidators: true });
  if (!s) return fail(res, 404, 'Skill not found');
  await log(req.userId, s.level > before ? 'skill_improved' : 'skill_updated', s.name);
  ok(res, s);
});
router.delete('/skills/:id', async (req, res) => {
  const s = await M.Skill.findOneAndDelete({ _id: req.params.id, user: req.userId });
  s ? ok(res, s) : fail(res, 404, 'Skill not found');
});

router.post('/analysis', async (req, res) => {
  const [user, skills] = await load(req.userId);
  if (!skills.length) return fail(res, 400, 'Add at least one skill first');
  const analysis = analyze(skills);
  const results = recommend(skills, user.interests);
  const note = await feedback(user, analysis, results[0]);
  await M.Assessment.create({ user: req.userId, overall: analysis.overall, readiness: results[0].score, feedback: note.text });
  await M.CareerRecommendation.create({ user: req.userId, results: results.slice(0, 5) });
  await log(req.userId, 'analysis', 'Skills analyzed');
  ok(res, { ...analysis, feedback: note });
});

router.get('/analysis/latest', async (req, res) => {
  const [, skills] = await load(req.userId);
  const last = await M.Assessment.findOne({ user: req.userId }).sort('-createdAt');
  ok(res, last && { ...analyze(skills), feedback: { text: last.feedback } });
});

router.get('/careers', async (req, res) => {
  const [user, skills] = await load(req.userId);
  const results = recommend(skills, user.interests);
  if (skills.length) await M.CareerRecommendation.findOneAndUpdate({ user: req.userId }, { results: results.slice(0, 5) }, { upsert: true });
  ok(res, results);
});
router.get('/careers/:id', async (req, res) => {
  const career = CAREERS.find((c) => c.id === req.params.id);
  if (!career) return fail(res, 404, 'Career not found');
  const [user, skills] = await load(req.userId);
  ok(res, match(career, skills, user.interests));
});

router.post('/roadmap/:careerId', async (req, res) => {
  const career = CAREERS.find((c) => c.id === req.params.careerId);
  if (!career) return fail(res, 404, 'Career not found');
  const [, skills] = await load(req.userId);
  const key = { user: req.userId, careerId: career.id };
  const old = await M.LearningRoadmap.findOne(key);
  const done = new Set(old?.phases.filter((p) => p.completed).map((p) => p.topic));
  const phases = match(career, skills).gaps.map((g) => ({
    topic: g.name, description: `Reach level ${g.required} of 4 in ${g.name}`,
    resource: DOCS[g.name] || `https://www.youtube.com/results?search_query=${encodeURIComponent(g.name + ' full course')}`,
    weeks: Math.max(g.required - g.current, 0) * 3,
    difficulty: g.required >= 3 ? 'Advanced' : 'Intermediate',
    completed: g.status === 'acquired' || done.has(g.name),
  }));
  phases.push({ topic: `${career.title} project`, description: 'Build and publish a portfolio project', resource: 'https://roadmap.sh', weeks: 4, difficulty: 'Advanced', completed: done.has(`${career.title} project`) });
  ok(res, await M.LearningRoadmap.findOneAndUpdate(key, { phases }, { new: true, upsert: true }));
});
router.patch('/roadmap/:careerId/:index', async (req, res) => {
  const map = await M.LearningRoadmap.findOne({ user: req.userId, careerId: req.params.careerId });
  const phase = map?.phases[Number(req.params.index)];
  if (!phase) return fail(res, 404, 'Phase not found');
  phase.completed = Boolean(req.body?.completed);
  await map.save();
  if (phase.completed) await log(req.userId, 'module_completed', phase.topic);
  ok(res, map);
});

router.get('/progress', async (req, res) => {
  const q = { user: req.userId };
  const [activity, history, roadmaps] = await Promise.all([
    M.Progress.find(q).sort('-createdAt').limit(200), M.Assessment.find(q).sort('createdAt'), M.LearningRoadmap.find(q),
  ]);
  ok(res, { activity, history, roadmaps });
});
export default router;

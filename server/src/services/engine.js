import { CAREERS } from './careers.js';
const NAMES = ['', 'Beginner', 'Intermediate', 'Advanced', 'Expert'];
const SOFT = ['communication', 'problem solving', 'leadership', 'teamwork', 'time management'];
const INTERESTS = { 'web development': ['fullstack', 'frontend', 'backend'], 'artificial intelligence': ['aiml', 'scientist'], data: ['analyst', 'scientist'], cloud: ['cloud', 'devops'], security: ['security'], design: ['uiux'] };
const avg = (list) => list.length ? Math.round(list.reduce((n, s) => n + s.level * 25, 0) / list.length) : 0;

export function match(career, skills, interests = []) {
  const have = new Map(skills.map((s) => [s.name.toLowerCase(), s.level]));
  const gaps = career.skills.map((r) => {
    const current = have.get(r.name.toLowerCase()) || 0;
    return {
      name: r.name, weight: r.weight, current, required: r.level,
      gapPercent: Math.round(Math.max(r.level - current, 0) / r.level * 100),
      status: current >= r.level ? 'acquired' : current ? 'improve' : 'missing',
      priority: current >= r.level ? 'None' : r.weight === 3 ? 'High' : r.weight === 2 ? 'Medium' : 'Low',
    };
  });
  const total = gaps.reduce((n, g) => n + g.weight, 0);
  const score = Math.round(gaps.reduce((n, g) => n + g.weight * Math.min(g.current / g.required, 1), 0) / total * 100);
  const interested = interests.some((i) => INTERESTS[i.toLowerCase()]?.includes(career.id));
  const owned = gaps.filter((g) => g.current).map((g) => `${g.name} (${NAMES[g.current]})`);
  const reason = `${owned.length ? 'You have ' + owned.join(', ') : 'You have no required skills yet'}.${interested ? ' It also matches your interests.' : ''}`;
  return { ...career, score, interested, reason, gaps };
}

// Interests add a ranking boost only; the displayed score stays skill-based.
export const recommend = (skills, interests) => CAREERS.map((c) => match(c, skills, interests))
  .sort((a, b) => (b.score + b.interested * 5) - (a.score + a.interested * 5));

export function analyze(skills) {
  const sorted = [...skills].sort((a, b) => b.level - a.level);
  const soft = skills.filter((s) => SOFT.includes(s.name.toLowerCase()));
  return {
    overall: avg(skills), technical: avg(skills.filter((s) => !soft.includes(s))), soft: avg(soft),
    strongest: sorted.slice(0, 3).map((s) => s.name),
    weakest: sorted.slice(3).slice(-3).map((s) => s.name),
  };
}

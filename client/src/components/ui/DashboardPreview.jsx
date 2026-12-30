import { useState } from 'react';
import LevelMeter from '../skills/LevelMeter.jsx';
import { demoCareers } from '../../data/landingContent.js';

export default function DashboardPreview() {
  const [i, setI] = useState(0);
  const { skills } = demoCareers[i];
  const total = skills.reduce((n, s) => n + s[3], 0);
  const score = Math.round(skills.reduce((n, [, have, need, w]) => n + w * Math.min(have / need, 1), 0) / total * 100);
  return (
    <div className="rise rounded-2xl border border-white/15 bg-surface/90 p-5 shadow-2xl shadow-violet/20 sm:p-6">
      <p className="text-sm text-slate-400">Demonstration data: Alex, B.E Computer Science</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {demoCareers.map((c, n) => <button key={c.title} onClick={() => setI(n)} aria-pressed={n === i} className={`rounded-md px-3 py-2 text-sm transition ${n === i ? 'bg-blue text-white' : 'bg-white/5 text-slate-300 hover:bg-white/10'}`}>{c.title}</button>)}
      </div>
      <p className="mt-6 text-5xl font-bold tabular-nums">{score}% <span className="text-base font-normal text-slate-400">career match</span></p>
      <ul className="mt-6 space-y-4">
        {skills.map(([name, have, need]) => (
          <li key={name} className="grid grid-cols-[8rem_1fr_4.5rem] items-center gap-3 text-sm">
            <span>{name}</span><LevelMeter current={have} required={need} />
            <span className="text-right text-slate-400">{have >= need ? 'Ready' : have ? 'Improve' : 'Missing'}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

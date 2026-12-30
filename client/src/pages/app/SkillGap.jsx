import { Link } from 'react-router-dom';
import Card from '../../components/ui/Card.jsx';
import CareerPicker from '../../components/ui/CareerPicker.jsx';
import LevelMeter from '../../components/skills/LevelMeter.jsx';
import { useCareer } from '../../hooks/useCareer.js';
import { LEVELS } from '../../data/skillCatalog.js';
const LABEL = { acquired: ['Acquired', 'text-green-400'], improve: ['Needs improvement', 'text-yellow-400'], missing: ['Missing', 'text-red-400'] };

export default function SkillGap() {
  const { list, career, select, error } = useCareer();
  if (!career) return <p role="status">{error || 'Loading gap report…'}</p>;
  return (
    <div className="max-w-4xl space-y-4">
      <h1 className="text-2xl font-bold">Skill Gap Analysis</h1>
      <CareerPicker list={list} career={career} select={select} />
      <Card title={career.description}>{career.gaps.map((g) => (
        <div key={g.name} className="border-b border-line py-3">
          <p className="flex justify-between gap-3"><span>{g.name}</span><span className={LABEL[g.status][1]}>{LABEL[g.status][0]}</span></p>
          <div className="my-2"><LevelMeter current={g.current} required={g.required} /></div>
          <p className="text-sm text-slate-400">Current: {LEVELS[g.current - 1] || 'None'} · Required: {LEVELS[g.required - 1]} · Gap: {g.gapPercent}% · Priority: {g.priority}</p>
          {g.status !== 'acquired' && <p className="text-sm">{g.current ? 'Practise with a small project to reach' : 'Start with the basics, then work towards'} {LEVELS[g.required - 1]}.</p>}
        </div>
      ))}</Card>
      <Link className="text-blue-300 underline" to={`/app/roadmap?career=${career.id}`}>Build my learning roadmap</Link>
    </div>
  );
}

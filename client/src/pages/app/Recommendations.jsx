import { Link } from 'react-router-dom';
import Card from '../../components/ui/Card.jsx';
import { useApi } from '../../hooks/useApi.js';

export default function Recommendations() {
  const { data, error } = useApi('/careers');
  if (!data) return <p role="status">{error || 'Matching careers…'}</p>;
  const names = (c, keep) => c.gaps.filter(keep).map((g) => g.name).join(', ') || 'None';
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Career Recommendations</h1>
      <p className="text-sm text-slate-400">Salary and demand are illustrative estimates.</p>
      <div className="grid gap-4 xl:grid-cols-2">{data.map((c, i) => (
        <Card key={c.id} title={`${i + 1}. ${c.title}: ${c.score}% match`}>
          <div className="space-y-2 text-sm">
            <progress className="w-full" max="100" value={c.score} aria-label="Match" />
            <p>{c.description}</p><p className="text-slate-400">{c.reason}</p>
            <p><b>Required:</b> {names(c, () => true)}</p>
            <p><b>You have:</b> {names(c, (g) => g.current)}</p>
            <p><b>Missing:</b> {names(c, (g) => !g.current)}</p>
            <p>{c.salary} · {c.demand} demand · {c.experience} level</p>
            <p className="flex gap-4 text-blue-300 underline"><Link to={`/app/gap?career=${c.id}`}>View career details</Link><Link to={`/app/roadmap?career=${c.id}`}>Roadmap</Link></p>
          </div>
        </Card>
      ))}</div>
    </div>
  );
}

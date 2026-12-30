import { useState } from 'react';
import Card from '../../components/ui/Card.jsx';
import Button from '../../components/ui/Button.jsx';
import SkillDistribution from '../../components/charts/SkillDistribution.jsx';
import { api } from '../../services/api.js';
import { useApi } from '../../hooks/useApi.js';
import { useCareer } from '../../hooks/useCareer.js';

export default function Analysis() {
  const latest = useApi('/analysis/latest');
  const skills = useApi('/skills').data || [];
  const { career } = useCareer();
  const [status, setStatus] = useState({});
  async function run() {
    setStatus({ busy: true });
    try { await api('/analysis', { method: 'POST' }); await latest.reload(); setStatus({}); }
    catch (e) { setStatus({ error: e.message }); }
  }
  const a = latest.data;
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">AI Skill Analysis</h1>
      <Button onClick={run} disabled={status.busy}>{status.busy ? 'Analyzing…' : 'Analyze My Skills'}</Button>
      {(status.error || latest.error) && <p role="alert" className="text-red-300">{status.error || latest.error}</p>}
      {latest.loading ? <p role="status">Loading…</p> : !a ? <p className="text-slate-400">No analysis yet. Add skills, then select Analyze.</p> : <>
        <div className="grid gap-4 sm:grid-cols-3">{[['Overall', a.overall], ['Technical', a.technical], ['Soft skills', a.soft]].map(([n, v]) => <Card key={n} title={n}><p className="mb-2 text-3xl font-bold">{v}%</p><progress className="w-full" max="100" value={v} aria-label={n} /></Card>)}</div>
        <div className="grid gap-4 lg:grid-cols-2">
          <Card title="Strengths">{a.strongest.map((n) => <p key={n}>{n}: among your highest-rated skills</p>)}</Card>
          <Card title="Weakest skills">{a.weakest.length ? a.weakest.map((n) => <p key={n}>{n}: rated below your strengths</p>) : <p>Add more than three skills to compare.</p>}</Card>
          <Card title={`What to improve for ${career?.title || 'your goal'}`}>{career?.gaps.filter((g) => g.status !== 'acquired').sort((x, y) => y.weight - x.weight).map((g) => <p key={g.name} className="py-1">{g.name}: level {g.current} now, {g.required} needed ({g.priority} priority)</p>)}</Card>
          <Card title="Skill distribution"><SkillDistribution skills={skills} /></Card>
          <Card title="Personalized feedback" className="lg:col-span-2"><p className="whitespace-pre-line">{a.feedback.text}</p></Card>
        </div>
      </>}
    </div>
  );
}

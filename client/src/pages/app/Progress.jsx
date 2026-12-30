import { ResponsiveContainer, LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import Card from '../../components/ui/Card.jsx';
import { useApi } from '../../hooks/useApi.js';
const WEEK = 7 * 24 * 60 * 60 * 1000;

export default function Progress() {
  const { data, error } = useApi('/progress');
  if (!data) return <p role="status">{error || 'Loading progress…'}</p>;
  const { activity, history, roadmaps } = data;
  const weekly = Array.from({ length: 8 }, (_, i) => ({ week: i === 7 ? 'Now' : `${7 - i}w ago`, actions: activity.filter((a) => Math.floor((Date.now() - new Date(a.createdAt)) / WEEK) === 7 - i).length }));
  const scores = history.map((h) => ({ date: new Date(h.createdAt).toLocaleDateString(), readiness: h.readiness }));
  const names = (type) => [...new Set(activity.filter((a) => a.type === type).map((a) => a.detail))].join(', ') || 'None yet';
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Progress Tracking</h1>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Skills added">{names('skill_added')}</Card>
        <Card title="Skills improved">{names('skill_improved')}</Card>
        <Card title="Weekly activity"><ResponsiveContainer height={220}><BarChart data={weekly}><XAxis dataKey="week" fontSize={12} /><YAxis allowDecimals={false} width={30} /><Tooltip contentStyle={{ background: '#0B1020' }} /><Bar dataKey="actions" fill="#3B82F6" /></BarChart></ResponsiveContainer></Card>
        <Card title="Career readiness over time">{scores.length ? <ResponsiveContainer height={220}><LineChart data={scores}><XAxis dataKey="date" fontSize={12} /><YAxis domain={[0, 100]} width={30} /><Tooltip contentStyle={{ background: '#0B1020' }} /><Line dataKey="readiness" stroke="#A78BFA" strokeWidth={3} /></LineChart></ResponsiveContainer> : <p>Run a skill analysis to start this chart.</p>}</Card>
      </div>
      <Card title="Completed topics and roadmap progress">{roadmaps.length ? roadmaps.map((r) => { const done = r.phases.filter((p) => p.completed); return <div key={r._id} className="mb-4"><p>{r.careerId}: {done.length} of {r.phases.length}</p><progress className="w-full" max={r.phases.length} value={done.length} aria-label={r.careerId} /><p className="text-sm text-slate-400">{done.map((p) => p.topic).join(', ')}</p></div>; }) : <p>Open the Learning Roadmap to begin.</p>}</Card>
    </div>
  );
}

import { useEffect, useState } from 'react';
import Card from '../../components/ui/Card.jsx';
import CareerPicker from '../../components/ui/CareerPicker.jsx';
import { api } from '../../services/api.js';
import { useCareer } from '../../hooks/useCareer.js';

export default function Roadmap() {
  const { list, career, select, error } = useCareer();
  const [map, setMap] = useState(null);
  const [failed, setFailed] = useState('');
  const [busy, setBusy] = useState(false);
  const id = career?.id;
  useEffect(() => {
    if (!id) return;
    let live = true;
    setMap(null); setFailed('');
    api(`/roadmap/${id}`, { method: 'POST' }).then((m) => live && setMap(m)).catch((e) => live && setFailed(e.message));
    return () => { live = false; };
  }, [id]);
  async function toggle(i, completed) {
    setBusy(true);
    try { setMap(await api(`/roadmap/${id}/${i}`, { method: 'PATCH', body: { completed } })); setFailed(''); }
    catch (e) { setFailed(e.message); }
    setBusy(false);
  }
  if (!career) return <p role="status">{error || 'Loading roadmap…'}</p>;
  const done = map?.phases.filter((p) => p.completed).length;
  return (
    <div className="max-w-3xl space-y-4">
      <h1 className="text-2xl font-bold">Learning Roadmap</h1>
      <CareerPicker list={list} career={career} select={select} />
      {failed && <p role="alert" className="text-red-300">{failed}</p>}
      {!map ? !failed && <p role="status">Building your roadmap…</p> : <>
        <p>{done} of {map.phases.length} completed</p><progress className="w-full" max={map.phases.length} value={done} aria-label="Roadmap progress" />
        {map.phases.map((p, i) => (
          <Card key={p.topic} title={`Phase ${i + 1}: ${p.topic}`}>
            <p>{p.description}</p>
            <p className="my-2 text-sm text-slate-400">{p.weeks ? `About ${p.weeks} weeks` : 'Already at level'} · {p.difficulty}</p>
            <a className="text-sm text-blue-300 underline" href={p.resource} target="_blank" rel="noreferrer">Learning resource</a>
            <label className="mt-3 flex gap-2"><input type="checkbox" checked={p.completed} disabled={busy} onChange={(e) => toggle(i, e.target.checked)} />Completed</label>
          </Card>
        ))}
      </>}
    </div>
  );
}

import { useEffect, useState } from 'react';
import Card from '../../components/ui/Card.jsx';
import Input from '../../components/ui/Input.jsx';
import Button from '../../components/ui/Button.jsx';
import { api } from '../../services/api.js';
import { useApi } from '../../hooks/useApi.js';
import { useAuth } from '../../hooks/useAuth.js';
import { INTERESTS } from '../../data/skillCatalog.js';
const FIELDS = [['name', 'Full name'], ['education', 'Education level'], ['occupation', 'Current study or profession'], ['college', 'College or university'], ['degree', 'Degree'], ['specialization', 'Specialization'], ['year', 'Current year of study'], ['experience', 'Experience level'], ['careerGoal', 'Career goal']];

export default function Profile() {
  const { data, error } = useApi('/profile');
  const careers = useApi('/careers').data || [];
  const { setUser } = useAuth();
  const [form, setForm] = useState(null);
  const [status, setStatus] = useState({});
  useEffect(() => { if (data) setForm(data); }, [data]);
  if (!form) return <p role="status">{error || 'Loading profile…'}</p>;
  const set = (k, v) => { setForm({ ...form, [k]: v }); setStatus({}); };
  const options = { experience: ['Fresher', 'Internship', '1-2 years', '3+ years'], careerGoal: careers.map((c) => c.title) };
  async function save(e) {
    e.preventDefault();
    setStatus({ busy: true });
    try { const u = await api('/profile', { method: 'PUT', body: form }); setUser(u); setStatus({ message: 'Profile saved.' }); }
    catch (err) { setStatus({ message: err.message }); }
  }
  return (
    <form onSubmit={save} className="max-w-3xl space-y-4">
      <h1 className="text-2xl font-bold">My Profile</h1>
      <Card><div className="grid gap-4 sm:grid-cols-2">{FIELDS.map(([k, label]) => <Input key={k} name={k} label={label} options={options[k]} value={form[k] || ''} onChange={(e) => set(k, e.target.value)} />)}</div></Card>
      <Card title="Interests"><div className="flex flex-wrap gap-4">{INTERESTS.map((i) => <label key={i} className="flex items-center gap-2"><input type="checkbox" checked={form.interests?.includes(i) || false} onChange={(e) => set('interests', e.target.checked ? [...(form.interests || []), i] : form.interests.filter((x) => x !== i))} />{i}</label>)}</div></Card>
      {status.message && <p role="status">{status.message}</p>}
      <Button type="submit" disabled={status.busy}>{status.busy ? 'Saving…' : 'Save profile'}</Button>
    </form>
  );
}

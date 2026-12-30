import { useState } from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import Card from '../../components/ui/Card.jsx';
import Input from '../../components/ui/Input.jsx';
import Button from '../../components/ui/Button.jsx';
import LevelMeter from '../../components/skills/LevelMeter.jsx';
import { api } from '../../services/api.js';
import { useApi } from '../../hooks/useApi.js';
import { CATALOG, LEVELS, categoryOf } from '../../data/skillCatalog.js';
const empty = { name: '', level: 'Beginner' };

export default function Assessment() {
  const { data, error, loading, reload } = useApi('/skills');
  const [form, setForm] = useState(empty);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState({});
  const shown = (data || []).filter((s) => s.name.toLowerCase().includes(search.toLowerCase()) && (!category || s.category === category));

  async function run(path, options, message) {
    setStatus({ busy: true });
    try { await api(path, options); await reload(); setStatus({ message }); return true; }
    catch (e) { setStatus({ message: e.message }); }
  }
  async function save(e) {
    e.preventDefault();
    const name = form.name.trim();
    if (!name) return setStatus({ message: 'Enter a skill name.' });
    const body = { name, category: categoryOf(name), level: LEVELS.indexOf(form.level) + 1 };
    if (await run(form.id ? `/skills/${form.id}` : '/skills', { method: form.id ? 'PUT' : 'POST', body }, 'Skill saved.')) setForm(empty);
  }
  return (
    <div className="max-w-3xl space-y-4">
      <h1 className="text-2xl font-bold">Skill Assessment</h1>
      <Card title={form.id ? 'Edit skill' : 'Add a skill'}>
        <form onSubmit={save} className="grid items-end gap-3 sm:grid-cols-[1fr_12rem_auto]">
          <Input name="skill" label="Skill (pick or type your own)" list="catalog" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <Input name="level" label="Proficiency" options={LEVELS} value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value || 'Beginner' })} />
          <Button type="submit" disabled={status.busy}>{form.id ? 'Update' : 'Add'}</Button>
          <datalist id="catalog">{Object.values(CATALOG).flat().map((s) => <option key={s} value={s} />)}</datalist>
        </form>
        {form.id && <button className="mt-3 text-sm underline" onClick={() => setForm(empty)}>Cancel edit</button>}
      </Card>
      {status.message && <p role="status">{status.message}</p>}
      <div className="grid gap-3 sm:grid-cols-2">
        <Input name="search" label="Search skills" value={search} onChange={(e) => setSearch(e.target.value)} />
        <Input name="category" label="Category" options={Object.keys(CATALOG)} value={category} onChange={(e) => setCategory(e.target.value)} />
      </div>
      <Card>
        {loading ? <p role="status">Loading skills…</p> : error ? <p role="alert">{error}</p> : !shown.length ? <p className="text-slate-400">No skills to show. Add one, or clear the filters.</p> : shown.map((s) => (
          <div key={s._id} className="grid grid-cols-[1fr_7rem_auto] items-center gap-3 py-2">
            <div><p>{s.name}</p><p className="text-sm text-slate-400">{LEVELS[s.level - 1]}</p></div>
            <LevelMeter current={s.level} required={s.level} />
            <div className="flex">
              <button className="p-2" aria-label={`Edit ${s.name}`} onClick={() => setForm({ id: s._id, name: s.name, level: LEVELS[s.level - 1] })}><Pencil size={16} /></button>
              <button className="p-2 text-red-300" aria-label={`Delete ${s.name}`} disabled={status.busy} onClick={() => window.confirm(`Delete ${s.name}?`) && run(`/skills/${s._id}`, { method: 'DELETE' }, 'Skill deleted.')}><Trash2 size={16} /></button>
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}

import Card from '../../components/ui/Card.jsx';
import Button from '../../components/ui/Button.jsx';
import SkillDistribution from '../../components/charts/SkillDistribution.jsx';
import { useApi } from '../../hooks/useApi.js';
import { useAuth } from '../../hooks/useAuth.js';
import { completion } from '../../utils/format.js';

export default function Overview() {
  const { notice } = useAuth();
  const requests = [useApi('/profile'), useApi('/skills'), useApi('/careers'), useApi('/progress')];
  const error = requests.find((r) => r.error)?.error;
  if (error) return <p role="alert" className="text-red-300">{error}</p>;
  if (requests.some((r) => r.loading)) return <p role="status">Loading your dashboard…</p>;
  const [profile, skills, careers, progress] = requests.map((r) => r.data);
  const goal = careers.find((c) => c.title === profile.careerGoal) || careers[0];
  const phases = progress.roadmaps.flatMap((r) => r.phases);
  const stats = [['Profile complete', `${completion(profile)}%`], ['Skills added', skills.length], [`Readiness: ${skills.length ? goal.title : 'add skills'}`, `${skills.length ? goal.score : 0}%`], ['Learning progress', phases.length ? `${Math.round(phases.filter((p) => p.completed).length / phases.length * 100)}%` : 'Not started']];
  return (
    <div className="space-y-5">
      {notice && <p role="status" className="text-green-300">{notice}</p>}
      <h1 className="text-2xl font-bold">Welcome, {profile.name}</h1>
      <div className="flex flex-wrap gap-3"><Button to="/app/skills">Add skills</Button><Button to="/app/profile" variant="outline">Edit profile</Button></div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{stats.map(([label, value]) => <Card key={label}><p className="text-sm text-slate-400">{label}</p><p className="mt-2 text-3xl font-bold tabular-nums">{value}</p></Card>)}</div>
      <div className="grid gap-4 xl:grid-cols-2">
        <Card title="Recommended careers">{skills.length ? careers.slice(0, 3).map((c) => <div key={c.id} className="mb-4"><p className="flex justify-between font-medium"><span>{c.title}</span><span>{c.score}%</span></p><p className="text-sm text-slate-400">{c.reason}</p></div>) : <p className="text-slate-400">Add a skill to see your matches.</p>}</Card>
        <Card title="Skill distribution">{skills.length ? <SkillDistribution skills={skills} /> : <p className="text-slate-400">No skills yet.</p>}</Card>
        <Card title="Recent activity" className="xl:col-span-2">{progress.activity.length ? progress.activity.slice(0, 6).map((a) => <p key={a._id} className="flex justify-between py-1 text-sm"><span>{a.type.replace('_', ' ')}: {a.detail}</span><time className="text-slate-400">{new Date(a.createdAt).toLocaleDateString()}</time></p>) : <p className="text-slate-400">Your changes will appear here.</p>}</Card>
      </div>
    </div>
  );
}

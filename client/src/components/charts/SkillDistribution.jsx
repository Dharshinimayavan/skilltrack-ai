import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { categoryOf } from '../../data/skillCatalog.js';
export default function SkillDistribution({ skills }) {
  const counts = {};
  skills.forEach((s) => { const c = categoryOf(s.name); counts[c] = (counts[c] || 0) + 1; });
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={Object.entries(counts).map(([name, total]) => ({ name, total }))} layout="vertical">
        <XAxis type="number" allowDecimals={false} stroke="#94a3b8" />
        <YAxis type="category" dataKey="name" width={130} stroke="#94a3b8" fontSize={12} />
        <Tooltip contentStyle={{ background: '#0B1020', border: '1px solid #26304A' }} cursor={false} />
        <Bar dataKey="total" name="Skills" fill="#3B82F6" radius={4} />
      </BarChart>
    </ResponsiveContainer>
  );
}

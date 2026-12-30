export default function CareerPicker({ list, career, select }) {
  return <label className="block text-sm">Career <select value={career.id} onChange={(e) => select(e.target.value)} className="ml-2 h-11 rounded-lg bg-white px-3 text-navy">{list.map((c) => <option key={c.id} value={c.id}>{c.title} ({c.score}%)</option>)}</select></label>;
}

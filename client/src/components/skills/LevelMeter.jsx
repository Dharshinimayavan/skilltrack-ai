export default function LevelMeter({ current, required }) {
  return (
    <div className="flex gap-1" role="img" aria-label={`Level ${current} of 4, career needs ${required}`}>
      {[1, 2, 3, 4].map((n) => <span key={n} className={`h-2.5 flex-1 rounded-sm transition-colors duration-500 ${n <= current ? (current >= required ? 'bg-green-400' : 'bg-yellow-400') : n <= required ? 'border border-red-400' : 'bg-white/10'}`} />)}
    </div>
  );
}

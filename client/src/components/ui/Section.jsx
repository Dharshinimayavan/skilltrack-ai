export default function Section({ id, title, className = 'bg-mist', children }) {
  return (
    <section id={id} className={`px-5 py-20 ${className}`}>
      <div className="mx-auto max-w-6xl"><h2 className="mb-10 text-3xl font-bold tracking-tight">{title}</h2>{children}</div>
    </section>
  );
}

export default function Card({ title, className = '', children }) {
  return <section className={`rounded-xl border border-line bg-surface p-5 ${className}`}>{title && <h2 className="mb-4 font-semibold">{title}</h2>}{children}</section>;
}

import { Link } from 'react-router-dom';
const styles = {
  primary: 'bg-blue text-white hover:bg-blue-500 shadow-lg shadow-blue/30',
  outline: 'border border-slate-500/50 text-white hover:bg-white/10',
  light: 'bg-white text-navy hover:bg-slate-100',
};
export default function Button({ to, variant = 'primary', className = '', children, ...props }) {
  const cls = `inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 font-semibold transition hover:-translate-y-0.5 ${styles[variant]} ${className}`;
  if (!to) return <button type="button" className={`${cls} disabled:opacity-60`} {...props}>{children}</button>;
  return to.startsWith('#') ? <a href={to} className={cls}>{children}</a> : <Link to={to} className={cls}>{children}</Link>;
}

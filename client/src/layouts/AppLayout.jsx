import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, User, ListChecks, LogOut, Menu, BrainCircuit, Compass, SearchCheck, Route, TrendingUp } from 'lucide-react';
import Logo from '../components/layout/Logo.jsx';
import { useAuth } from '../hooks/useAuth.js';
const links = [['/app', 'Overview', LayoutDashboard], ['/app/profile', 'My Profile', User], ['/app/skills', 'Skill Assessment', ListChecks], ['/app/analysis', 'Skill Analysis', BrainCircuit], ['/app/careers', 'Career Recommendations', Compass], ['/app/gap', 'Skill Gap Analysis', SearchCheck], ['/app/roadmap', 'Learning Roadmap', Route], ['/app/progress', 'Progress Tracking', TrendingUp]];

export default function AppLayout() {
  const { logout } = useAuth();
  const [open, setOpen] = useState(false);
  const item = 'flex w-full items-center gap-3 rounded-lg px-3 py-2.5';
  return (
    <div className="min-h-screen bg-navy text-slate-100 lg:flex">
      <header className="flex items-center justify-between border-b border-line p-4 lg:hidden"><Logo /><button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu"><Menu /></button></header>
      <aside className={`${open ? 'block' : 'hidden'} border-line p-4 lg:block lg:w-62 lg:shrink-0 lg:border-r`}>
        <div className="mb-8 hidden lg:block"><Logo /></div>
        <nav className="space-y-1">
          {links.map(([to, label, Icon]) => <NavLink key={to} to={to} end onClick={() => setOpen(false)} className={({ isActive }) => `${item} ${isActive ? 'bg-blue/20 text-white' : 'text-slate-400 hover:bg-white/5'}`}><Icon size={18} />{label}</NavLink>)}
          <button className={`${item} text-slate-400 hover:bg-white/5`} onClick={() => { logout(); window.location.assign('/'); }}><LogOut size={18} />Log out</button>
        </nav>
      </aside>
      <main className="min-w-0 flex-1 p-5 lg:p-8"><Outlet /></main>
    </div>
  );
}

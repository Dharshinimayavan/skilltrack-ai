import { Github, Linkedin, Mail } from 'lucide-react';
import Logo from './Logo.jsx';
import { footer, socials } from '../../data/landingContent.js';
const icons = { GitHub: Github, LinkedIn: Linkedin, Email: Mail };

export default function Footer() {
  return (
    <footer className="border-t border-line bg-navy px-5 py-14 text-sm text-slate-400">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 md:grid-cols-4">
        <div><Logo /><p className="mt-3">Know your skills. Plan your next step.</p></div>
        {Object.entries(footer).map(([title, links]) => (
          <div key={title}>
            <h3 className="mb-3 font-semibold text-white">{title}</h3>
            {links.map(([label, href]) => <a key={label} href={href} className="block py-1 hover:text-white">{label}</a>)}
          </div>
        ))}
        <div className="flex gap-3">
          {socials.map(([name, href]) => { const Icon = icons[name]; return <a key={name} href={href} aria-label={name} className="grid size-10 place-items-center rounded-lg border border-line transition hover:border-blue hover:text-white"><Icon size={18} /></a>; })}
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl">© 2026 SkillTrack AI. College project.</p>
    </footer>
  );
}

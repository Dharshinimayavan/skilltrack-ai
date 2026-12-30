import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Button from '../ui/Button.jsx';
import { useAuth } from '../../hooks/useAuth.js';
import Logo from './Logo.jsx';
const links = [['Home', 'home'], ['Features', 'features'], ['How It Works', 'how'], ['About', 'about']];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();
  const close = () => setOpen(false);
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-navy/80 backdrop-blur-lg">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Logo />
        <button className="p-2 text-white md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? <X /> : <Menu />}</button>
        <div onClick={close} className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-16 flex-col gap-4 border-b border-line bg-navy p-5 text-sm md:static md:flex md:flex-row md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0`}>
          {links.map(([label, id]) => <a key={id} href={`/#${id}`} className="text-slate-300 transition hover:text-white">{label}</a>)}
          {user ? <Button to="/app">Dashboard</Button> : <>
            <Button to="/login" variant="outline">Login</Button>
            <Button to="/register">Get Started</Button>
          </>}
        </div>
      </nav>
    </header>
  );
}

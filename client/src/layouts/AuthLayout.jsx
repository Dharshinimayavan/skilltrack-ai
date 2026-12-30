import { Outlet } from 'react-router-dom';
import Logo from '../components/layout/Logo.jsx';
export default function AuthLayout() {
  return (
    <main className="hero flex min-h-screen flex-col items-center justify-center gap-6 px-4 py-10">
      <Logo />
      <div className="rise w-full max-w-md rounded-2xl bg-white p-6 text-navy shadow-2xl sm:p-8"><Outlet /></div>
    </main>
  );
}

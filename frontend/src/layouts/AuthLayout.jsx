import { Outlet, useLocation } from 'react-router-dom';
import { Navigate } from 'react-router-dom';
import { Route, ShieldCheck, History } from 'lucide-react';
import Logo from '@/components/common/Logo';
import { Loading } from '@/components/common/States';
import { useAuth } from '@/context/AuthContext';

const POINTS = [
  [Route, 'Complaints are routed to the responsible department'],
  [History, 'Every status change is kept in a timeline'],
  [ShieldCheck, 'Students see only their own complaints'],
];

export default function AuthLayout() {
  const { user, ready } = useAuth();
  const { state } = useLocation();
  if (!ready) return <Loading />;
  if (user) {
    const home = user.role === 'admin' ? '/admin' : '/student';
    return <Navigate to={state?.from?.startsWith(home) ? state.from : home} replace />;
  }

  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-[50.5%_49.5%]">
      <aside
        className="relative hidden flex-col justify-between overflow-hidden bg-navy bg-cover bg-center p-12 text-white lg:flex"
        style={{ backgroundImage: "url('/campus.jpg')" }}
      >
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(16,29,50,0.98)_0%,rgba(16,29,50,0.88)_38%,rgba(16,29,50,0.72)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-[linear-gradient(0deg,rgba(16,29,50,0.96),transparent)]" />
        <Logo className="relative z-10 text-xl text-white" />
        <div className="relative z-10 mb-1">
          <h2 className="max-w-[560px] text-[44px] font-bold leading-[1.08] tracking-tight">
            University issues deserve<br />
            <span className="text-cyan">better solutions.</span>
          </h2>
          <ul className="mt-10 space-y-7">
            {POINTS.map(([Icon, text]) => (
              <li key={text} className="flex items-center gap-5 text-[17px] font-medium text-white">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-cyan/10 ring-1 ring-cyan/10">
                  <Icon className="size-6 text-cyan" strokeWidth={1.8} />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative z-10 text-sm text-slate-300">University service management</p>
      </aside>
      <main className="flex min-h-screen flex-col items-center justify-center bg-white px-6 py-10 sm:px-10">
        <Logo className="mb-8 text-ink lg:hidden" />
        <div className="w-full max-w-[520px]"><Outlet /></div>
      </main>
    </div>
  );
}

import { Outlet, useLocation, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { History, Route as RouteIcon, ShieldCheck } from 'lucide-react';
import Logo from '@/components/common/Logo';
import { Loading } from '@/components/common/States';
import { useAuth } from '@/context/AuthContext';

const FEATURES = [
  [RouteIcon, 'Complaints are routed to the responsible department'],
  [History, 'Every status change is kept in a timeline'],
  [ShieldCheck, 'Students see only their own complaints'],
];

export default function AuthLayout() {
  const { user, ready } = useAuth();
  const { pathname, state } = useLocation();
  const loginView = pathname === '/login' || pathname === '/admin/login';
  if (!ready) return <Loading />;
  if (user) {
    const home = user.role === 'admin' ? '/admin' : '/student';
    return <Navigate to={state?.from?.startsWith(home) ? state.from : home} replace />;
  }

  if (loginView) {
    return (
      <div className="relative min-h-[100dvh] w-full overflow-hidden bg-navy">
        <motion.div
          aria-hidden="true"
          className="absolute inset-[-3%] bg-cover bg-center"
          style={{ backgroundImage: "url('/campus.jpg')" }}
          initial={{ scale: 1.06 }}
          animate={{ scale: 1.01 }}
          transition={{ duration: 12, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
        />
        <div className="absolute inset-0 bg-[#10243A]/75" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,36,58,0.38),rgba(16,36,58,0.12))]" />

        <Logo className="absolute left-6 top-6 z-20 text-lg text-white sm:left-10 sm:top-8 sm:text-xl" />

        <main className="relative z-10 flex min-h-[100dvh] items-center justify-center px-4 py-24 sm:px-8 sm:py-28">
          <Outlet />
        </main>

        <p className="absolute bottom-5 left-6 z-20 text-xs text-white/75 sm:bottom-8 sm:left-10 sm:text-sm">
          University service management
        </p>
      </div>
    );
  }

  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-[50.5%_49.5%]">
      <aside
        className="relative hidden flex-col justify-between overflow-hidden bg-navy bg-cover bg-center p-12 text-white lg:flex"
        style={{ backgroundImage: "url('/campus.jpg')" }}
      >
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(16,36,58,0.98)_0%,rgba(16,36,58,0.88)_38%,rgba(16,36,58,0.72)_100%)]" />
        <Logo className="relative z-10 text-xl text-white" />
        <div className="relative z-10 mb-1">
          <h2 className="max-w-[560px] text-[44px] font-bold leading-[1.08] tracking-tight">
            University issues deserve<br />
            <span className="text-cyan">better solutions.</span>
          </h2>
          <ul className="mt-10 space-y-7">
            {FEATURES.map(([Icon, text]) => (
              <li key={text} className="flex items-center gap-5 text-[17px] font-medium text-white">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-cyan/10 ring-1 ring-cyan/10 transition-transform duration-200 hover:scale-105">
                  <Icon className="size-6 text-cyan" strokeWidth={1.8} />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative z-10 text-sm text-slate-300">University service management</p>
      </aside>
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#F7F9FC] px-6 py-10 sm:px-10">
        <Logo className="mb-8 text-ink lg:hidden" />
        <div className="w-full max-w-[520px]"><Outlet /></div>
      </main>
    </div>
  );
}

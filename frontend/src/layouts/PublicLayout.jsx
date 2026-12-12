import { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from '@/components/common/Logo';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';

const LINKS = [['#features', 'Features'], ['#how', 'How it works'], ['#universities', 'For universities'], ['#faq', 'FAQ']];

export default function PublicLayout() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const home = user ? (user.role === 'admin' ? '/admin' : '/student') : null;

  const actions = home ? (
    <Button asChild size="sm"><Link to={home}>Open dashboard</Link></Button>
  ) : (
    <>
      <Button asChild size="sm" variant="ghost" className="text-white hover:bg-white/10"><Link to="/login">Log in</Link></Button>
      <Button asChild size="sm"><Link to="/register">Get Started</Link></Button>
    </>
  );

  return (
    <div className="bg-white">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-navy/95 text-white backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Logo />
          <nav aria-label="Sections" className="hidden gap-7 text-sm text-slate-300 md:flex">
            {LINKS.map(([href, label]) => <a key={href} href={href} className="hover:text-white">{label}</a>)}
          </nav>
          <div className="hidden items-center gap-2 md:flex">{actions}</div>
          <button type="button" className="p-2 md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <div className="space-y-1 border-t border-white/10 px-4 py-3 md:hidden">
            {LINKS.map(([href, label]) => (
              <a key={href} href={href} onClick={() => setOpen(false)} className="block py-2 text-slate-300">{label}</a>
            ))}
            <div className="flex gap-2 pt-2">{actions}</div>
          </div>
        )}
      </header>
      <Outlet />
      <footer className="bg-navy text-slate-400">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3">
          <div>
            <Logo className="text-white" />
            <p className="mt-3 max-w-xs text-sm">AI-Based University Complaint Classification &amp; Routing System. Classification uses transparent keyword rules.</p>
          </div>
          <div>
            <p className="mb-3 font-semibold text-white">Platform</p>
            <ul className="space-y-2">{LINKS.map(([href, label]) => <li key={href}><a href={href} className="hover:text-white">{label}</a></li>)}</ul>
          </div>
          <div>
            <p className="mb-3 font-semibold text-white">Access</p>
            <ul className="space-y-2">
              <li><Link to="/login" className="hover:text-white">Student login</Link></li>
              <li><Link to="/register" className="hover:text-white">Student registration</Link></li>
              <li><Link to="/admin/login" className="hover:text-white">Administrator login</Link></li>
            </ul>
          </div>
        </div>
        <p className="border-t border-white/10 py-4 text-center text-xs">© {new Date().getFullYear()} CampusFlow</p>
      </footer>
    </div>
  );
}

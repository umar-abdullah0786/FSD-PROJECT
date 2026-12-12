import { useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileStack, LayoutDashboard, Menu, Search, Settings } from 'lucide-react';
import Logo from '@/components/common/Logo';
import SidebarNav from '@/components/navigation/SidebarNav';
import ProfileMenu from '@/components/navigation/ProfileMenu';
import { Sheet } from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';

const ITEMS = [
  { to: '/admin', label: 'Analytics', icon: LayoutDashboard, end: true },
  { to: '/admin/complaints', label: 'Complaint Management', icon: FileStack },
  { to: '/admin/profile', label: 'Admin Profile', icon: Settings },
];

export default function AdminLayout() {
  const [open, setOpen] = useState(false);
  const [term, setTerm] = useState('');
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const search = (event) => {
    event.preventDefault();
    navigate(`/admin/complaints?search=${encodeURIComponent(term.trim())}`);
    setTerm('');
  };

  const brand = (
    <div className="flex h-16 items-center border-b border-white/10 px-5 text-white"><Logo to="/admin" /></div>
  );

  return (
    <div className="min-h-screen lg:pl-64">
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col bg-navy lg:flex">
        {brand}
        <p className="px-6 pt-4 text-[11px] font-semibold uppercase tracking-wider text-slate-500">Administration</p>
        <SidebarNav dark items={ITEMS} />
      </aside>
      <Sheet open={open} onOpenChange={setOpen} title="Navigation" className="bg-navy text-white">
        {brand}
        <SidebarNav dark items={ITEMS} onNavigate={() => setOpen(false)} />
      </Sheet>
      <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b bg-white px-4 sm:px-6">
        <button type="button" className="rounded-md p-2 lg:hidden" aria-label="Open menu" onClick={() => setOpen(true)}><Menu className="size-5" /></button>
        <form onSubmit={search} role="search" className="relative max-w-md flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={term} onChange={(e) => setTerm(e.target.value)} aria-label="Search all complaints" placeholder="Search complaints, students…" className="bg-muted pl-9" />
        </form>
        <div className="ml-auto"><ProfileMenu profilePath="/admin/profile" /></div>
      </header>
      <motion.main key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }} className="p-4 sm:p-6">
        <Outlet />
      </motion.main>
    </div>
  );
}

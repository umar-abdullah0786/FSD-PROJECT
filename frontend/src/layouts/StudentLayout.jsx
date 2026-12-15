import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bell, FileText, LayoutDashboard, Menu, PlusCircle, Route, Settings } from 'lucide-react';
import Logo from '@/components/common/Logo';
import SidebarNav from '@/components/navigation/SidebarNav';
import ProfileMenu from '@/components/navigation/ProfileMenu';
import NotificationMenu from '@/components/navigation/NotificationMenu';
import { Sheet } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';

const ITEMS = [
  { to: '/student', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/student/submit', label: 'Submit Complaint', icon: PlusCircle },
  { to: '/student/complaints', label: 'My Complaints', icon: FileText },
  { to: '/student/tracking', label: 'Tracking', icon: Route },
  { to: '/student/notifications', label: 'Notifications', icon: Bell },
  { to: '/student/profile', label: 'Profile Settings', icon: Settings },
];

export default function StudentLayout() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const brand = (
    <div className="flex h-14 items-center border-b border-white/10 px-5">
      <Logo to="/student" className="text-white" />
    </div>
  );

  return (
    <div className="min-h-screen lg:pl-60">
      <aside className="fixed inset-y-0 left-0 hidden w-60 flex-col border-r border-white/10 bg-gradient-to-b from-[#102B63] to-[#071D49] lg:flex">
        {brand}
        <SidebarNav items={ITEMS} dark />
        <p className="border-t border-white/10 px-5 py-3 text-xs text-white/70">Student portal</p>
      </aside>
      <Sheet
        open={open}
        onOpenChange={setOpen}
        title="Navigation"
        className="bg-gradient-to-b from-[#102B63] to-[#071D49] text-white"
      >
        {brand}
        <SidebarNav items={ITEMS} dark onNavigate={() => setOpen(false)} />
      </Sheet>
      <header className="sticky top-0 z-20 flex h-14 items-center gap-2 border-b bg-white/95 px-4 backdrop-blur">
        <button type="button" className="rounded-md p-2 lg:hidden" aria-label="Open menu" onClick={() => setOpen(true)}><Menu className="size-5" /></button>
        <div className="ml-auto flex items-center gap-2">
          <Button asChild size="sm" className="hidden sm:inline-flex"><Link to="/student/submit"><PlusCircle /> New complaint</Link></Button>
          <NotificationMenu />
          <ProfileMenu profilePath="/student/profile" />
        </div>
      </header>
      <motion.main key={pathname} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }} className="mx-auto max-w-6xl p-4 sm:p-6">
        <Outlet />
      </motion.main>
    </div>
  );
}

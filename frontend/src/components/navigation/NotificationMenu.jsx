import { Link, useLocation } from 'react-router-dom';
import { Bell } from 'lucide-react';
import { useState } from 'react';
import { complaintService } from '@/services/complaintService';
import { useFetch } from '@/hooks/useFetch';
import { useAuth } from '@/context/AuthContext';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { formatDateTime } from '@/utils/format';

const readSeen = (key) => {
  try { return Number(localStorage.getItem(key)) || 0; } catch { return 0; }
};

export default function NotificationMenu() {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const { data } = useFetch(complaintService.notifications, [pathname]);
  const key = `campusflow:seen:${user.id}`;
  const [seen, setSeen] = useState(() => readSeen(key));
  const items = data?.notifications || [];
  const unread = items.filter((item) => item.id > seen).length;

  const markSeen = (open) => {
    if (open || !items.length) return;
    const latest = Math.max(...items.map((item) => item.id));
    setSeen(latest);
    try { localStorage.setItem(key, String(latest)); } catch { /* storage unavailable */ }
  };

  return (
    <DropdownMenu onOpenChange={markSeen}>
      <DropdownMenuTrigger aria-label={`Notifications, ${unread} new`} className="relative rounded-md p-2 hover:bg-muted">
        <Bell className="size-5" />
        {unread > 0 && (
          <span className="absolute right-0.5 top-0.5 min-w-4 rounded-full bg-danger px-1 text-[10px] font-bold leading-4 text-white">{unread}</span>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-80 max-w-[90vw]">
        <p className="px-3 py-2 font-semibold">Notifications</p>
        <DropdownMenuSeparator />
        {items.length === 0 && <p className="px-3 py-4 text-muted-foreground">No updates yet.</p>}
        {items.slice(0, 5).map((item) => (
          <DropdownMenuItem key={item.id} asChild>
            <Link to={`/student/complaints/${item.complaint_id}`} className="!block">
              <p className="truncate font-medium">{item.title}</p>
              <p className="text-xs text-muted-foreground">{item.status} · {formatDateTime(item.updated_at)}</p>
            </Link>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild><Link to="/student/notifications">View all</Link></DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

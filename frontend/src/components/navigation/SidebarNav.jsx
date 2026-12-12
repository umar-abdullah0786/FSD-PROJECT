import { NavLink } from 'react-router-dom';
import { cn } from '@/lib/utils';

export default function SidebarNav({ items, dark, onNavigate }) {
  return (
    <nav aria-label="Main" className="flex-1 space-y-0.5 overflow-y-auto px-3 py-3">
      {items.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          onClick={onNavigate}
          className={({ isActive }) =>
            cn(
              'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
              dark
                ? isActive ? 'bg-brand text-white' : 'text-slate-300 hover:bg-white/10 hover:text-white'
                : isActive ? 'bg-brand/10 text-brand-dark' : 'text-muted-foreground hover:bg-muted hover:text-ink',
            )
          }
        >
          <Icon className="size-4" />
          {label}
        </NavLink>
      ))}
    </nav>
  );
}

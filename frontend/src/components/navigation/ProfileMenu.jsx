import { Link, useNavigate } from 'react-router-dom';
import { LogOut, Settings } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { initials } from '@/utils/format';

export default function ProfileMenu({ profilePath }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const signOut = async () => {
    navigate('/', { replace: true });
    await logout();
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label="Account menu" className="flex size-9 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        {initials(user.name)}
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <div className="px-3 py-2">
          <p className="font-semibold">{user.name}</p>
          <p className="text-xs text-muted-foreground">{user.email}</p>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link to={profilePath}><Settings /> Profile settings</Link>
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={signOut}><LogOut /> Log out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

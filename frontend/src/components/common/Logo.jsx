import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

export default function Logo({ to = '/', className }) {
  return (
    <Link to={to} className={cn('inline-flex items-center gap-2 text-base font-bold tracking-tight', className)}>
      <img src="/favicon.svg" alt="" className="size-7" />
      CampusFlow
    </Link>
  );
}

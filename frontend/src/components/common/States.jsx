import { AlertCircle, CheckCircle2, Inbox, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export const Loading = ({ label = 'Loading…' }) => (
  <div role="status" className="flex items-center justify-center gap-2 py-16 text-muted-foreground">
    <Loader2 className="size-5 animate-spin" /> {label}
  </div>
);

export const ErrorState = ({ message, onRetry }) => (
  <div role="alert" className="flex flex-col items-center gap-3 py-14 text-center">
    <AlertCircle className="size-8 text-danger" />
    <p className="max-w-sm">{message}</p>
    {onRetry && <Button variant="outline" onClick={onRetry}>Try again</Button>}
  </div>
);

export const EmptyState = ({ title, description, action }) => (
  <div className="flex flex-col items-center gap-2 px-4 py-14 text-center">
    <Inbox className="size-8 text-muted-foreground" />
    <p className="font-semibold">{title}</p>
    <p className="max-w-sm text-muted-foreground">{description}</p>
    {action && <div className="mt-2">{action}</div>}
  </div>
);

export function Alert({ type = 'error', children }) {
  if (!children) return null;
  const Icon = type === 'error' ? AlertCircle : CheckCircle2;
  return (
    <div
      role={type === 'error' ? 'alert' : 'status'}
      className={cn(
        'flex items-start gap-2 rounded-md border px-3 py-2.5 text-sm',
        type === 'error' ? 'border-danger/30 bg-danger/5 text-[#A8323B]' : 'border-success/30 bg-success/5 text-[#136B4D]',
      )}
    >
      <Icon className="mt-0.5 size-4 shrink-0" />
      <span>{children}</span>
    </div>
  );
}

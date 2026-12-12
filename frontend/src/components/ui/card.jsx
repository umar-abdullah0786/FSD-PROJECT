import { cn } from '@/lib/utils';

export const Card = ({ className, ...props }) => (
  <div className={cn('rounded-lg border bg-card shadow-card', className)} {...props} />
);
export const CardHeader = ({ className, ...props }) => (
  <div className={cn('flex flex-wrap items-center justify-between gap-2 border-b px-5 py-3.5', className)} {...props} />
);
export const CardTitle = ({ className, ...props }) => (
  <h2 className={cn('text-sm font-semibold text-ink', className)} {...props} />
);
export const CardContent = ({ className, ...props }) => <div className={cn('p-5', className)} {...props} />;

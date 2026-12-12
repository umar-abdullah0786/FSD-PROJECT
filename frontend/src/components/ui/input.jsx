import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

const base =
  'w-full rounded-md border border-input bg-white px-3 text-sm shadow-sm placeholder:text-muted-foreground/70 focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/25 aria-[invalid=true]:border-danger';

export const Input = forwardRef(({ className, ...props }, ref) => (
  <input ref={ref} className={cn(base, 'h-10', className)} {...props} />
));
Input.displayName = 'Input';

export const Textarea = forwardRef(({ className, ...props }, ref) => (
  <textarea ref={ref} className={cn(base, 'min-h-24 py-2.5', className)} {...props} />
));
Textarea.displayName = 'Textarea';

import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

/** Slide-in drawer used for mobile navigation. */
export function Sheet({ open, onOpenChange, title, className, children }) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-navy/50" />
        <Dialog.Content
          aria-describedby={undefined}
          className={cn('fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col bg-white shadow-pop', className)}
        >
          <Dialog.Title className="sr-only">{title}</Dialog.Title>
          <Dialog.Close aria-label="Close menu" className="absolute right-3 top-4 rounded-sm p-1 opacity-70 hover:opacity-100">
            <X className="size-5" />
          </Dialog.Close>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

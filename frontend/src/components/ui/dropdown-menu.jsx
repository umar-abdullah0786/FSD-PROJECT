import * as Primitive from '@radix-ui/react-dropdown-menu';
import { cn } from '@/lib/utils';

export const DropdownMenu = Primitive.Root;
export const DropdownMenuTrigger = Primitive.Trigger;

export const DropdownMenuContent = ({ className, ...props }) => (
  <Primitive.Portal>
    <Primitive.Content
      align="end"
      sideOffset={6}
      className={cn('z-50 min-w-52 rounded-lg border bg-white p-1 shadow-pop', className)}
      {...props}
    />
  </Primitive.Portal>
);
export const DropdownMenuItem = ({ className, ...props }) => (
  <Primitive.Item
    className={cn('flex cursor-pointer items-center gap-2 rounded-sm px-3 py-2 text-sm outline-none data-[highlighted]:bg-muted [&_svg]:size-4', className)}
    {...props}
  />
);
export const DropdownMenuSeparator = () => <Primitive.Separator className="my-1 h-px bg-border" />;

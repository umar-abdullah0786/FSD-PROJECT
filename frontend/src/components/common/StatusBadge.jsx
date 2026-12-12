import { STATUS_COLORS } from '@/constants';

export default function StatusBadge({ status }) {
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border bg-white px-2.5 py-0.5 text-xs font-medium text-ink">
      <span className="size-2 rounded-full" style={{ background: STATUS_COLORS[status] }} />
      {status}
    </span>
  );
}

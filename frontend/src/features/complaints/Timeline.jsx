import StatusBadge from '@/components/common/StatusBadge';
import { STATUS_COLORS } from '@/constants';
import { formatDateTime } from '@/utils/format';

export default function Timeline({ history }) {
  return (
    <ol className="relative">
      {history.map((entry, index) => (
        <li key={entry.id} className="relative pb-6 pl-7 last:pb-0">
          {index < history.length - 1 && <span className="absolute bottom-0 left-[6px] top-4 w-px bg-border" />}
          <span className="absolute left-0 top-1 size-[13px] rounded-full border-[3px] bg-white" style={{ borderColor: STATUS_COLORS[entry.status] }} />
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={entry.status} />
            <span className="text-xs text-muted-foreground">
              {entry.previous_status && entry.previous_status !== entry.status ? `from ${entry.previous_status} · ` : ''}
              {formatDateTime(entry.updated_at)}
            </span>
          </div>
          {entry.remarks && <p className="mt-1.5 whitespace-pre-wrap break-words">{entry.remarks}</p>}
          <p className="mt-1 text-xs text-muted-foreground">
            {entry.updated_by_name}{entry.updated_by_role === 'admin' ? ' · Administrator' : ''}
          </p>
        </li>
      ))}
    </ol>
  );
}

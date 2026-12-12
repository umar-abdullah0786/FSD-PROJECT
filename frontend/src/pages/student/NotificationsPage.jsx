import { Link } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import PageHeader from '@/components/common/PageHeader';
import StatusBadge from '@/components/common/StatusBadge';
import { EmptyState, ErrorState, Loading } from '@/components/common/States';
import { useFetch } from '@/hooks/useFetch';
import { complaintService } from '@/services/complaintService';
import { formatDateTime } from '@/utils/format';

export default function NotificationsPage() {
  const { data, error, loading, reload } = useFetch(complaintService.notifications);

  return (
    <>
      <PageHeader title="Notifications" description="The 15 latest administrator updates on your complaints." />
      <Card>
        {error ? <ErrorState message={error} onRetry={reload} /> : loading ? <Loading /> : data.notifications.length === 0 ? (
          <EmptyState title="No notifications" description="You will see updates here when an administrator acts on a complaint." />
        ) : (
          <ul className="divide-y">
            {data.notifications.map((item) => (
              <li key={item.id}>
                <Link to={`/student/complaints/${item.complaint_id}`} className="block px-5 py-4 hover:bg-muted/50">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-semibold">{item.title}</p>
                    <StatusBadge status={item.status} />
                  </div>
                  {item.remarks && <p className="mt-1 break-words">{item.remarks}</p>}
                  <p className="mt-1 text-xs text-muted-foreground">{item.reference_no} · {formatDateTime(item.updated_at)}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </>
  );
}

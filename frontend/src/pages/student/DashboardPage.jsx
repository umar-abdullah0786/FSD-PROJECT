import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, FileText, Loader, PlusCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import StatusBadge from '@/components/common/StatusBadge';
import PageHeader from '@/components/common/PageHeader';
import { EmptyState, ErrorState, Loading } from '@/components/common/States';
import { useAuth } from '@/context/AuthContext';
import { useFetch } from '@/hooks/useFetch';
import { complaintService } from '@/services/complaintService';
import { formatDate, formatDateTime } from '@/utils/format';

const load = async () => {
  const [summary, recent, activity] = await Promise.all([
    complaintService.summary(),
    complaintService.mine({ limit: 5 }),
    complaintService.notifications(),
  ]);
  return { totals: summary.totals, recent: recent.items, activity: activity.notifications };
};

export default function DashboardPage() {
  const { user } = useAuth();
  const { data, error, loading, reload } = useFetch(load);

  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (loading) return <Loading />;

  const metrics = [
    ['Total complaints', data.totals.all, FileText, 'text-navy', ''],
    ['Pending', data.totals.Pending, Clock, 'text-warning', 'Pending'],
    ['In progress', data.totals['In Progress'], Loader, 'text-brand', 'In Progress'],
    ['Resolved', data.totals.Resolved, CheckCircle2, 'text-success', 'Resolved'],
  ];

  return (
    <>
      <PageHeader title={`Welcome, ${user.name.split(' ')[0]}`} description="Here is where your complaints stand.">
        <Button asChild><Link to="/student/submit"><PlusCircle /> Submit complaint</Link></Button>
      </PageHeader>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map(([label, value, Icon, color, status], index) => (
          <motion.div key={label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
            <Link to={`/student/complaints${status ? `?status=${encodeURIComponent(status)}` : ''}`}>
              <Card className="rounded-xl border-white/80 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-pop">
                <div className="flex items-center justify-between text-muted-foreground">{label}<Icon className={`size-4 ${color}`} /></div>
                <p className="mt-2 text-3xl font-bold tabular-nums">{value}</p>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <Card>
          <CardHeader><CardTitle>Recent complaints</CardTitle><Button asChild variant="link" size="sm"><Link to="/student/complaints">View all</Link></Button></CardHeader>
          {data.recent.length === 0 ? (
            <EmptyState title="Nothing submitted yet" description="Report a problem and track it here." action={<Button asChild><Link to="/student/submit">Submit your first complaint</Link></Button>} />
          ) : (
            <ul className="divide-y">
              {data.recent.map((c) => (
                <li key={c.id}>
                  <Link to={`/student/complaints/${c.id}`} className="flex items-center justify-between gap-3 px-5 py-3 hover:bg-muted/50">
                    <div className="min-w-0">
                      <p className="truncate font-medium">{c.title}</p>
                      <p className="truncate text-xs text-muted-foreground">{c.reference_no} · {c.department || 'Manual Review'} · {formatDate(c.created_at)}</p>
                    </div>
                    <StatusBadge status={c.status} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card>
          <CardHeader><CardTitle>Complaint activity</CardTitle></CardHeader>
          <CardContent>
            {data.activity.length === 0 ? <p className="text-muted-foreground">Updates from administrators will appear here.</p> : (
              <ul className="space-y-4">
                {data.activity.slice(0, 5).map((item) => (
                  <li key={item.id} className="border-l-2 border-brand/40 pl-3">
                    <Link to={`/student/complaints/${item.complaint_id}`} className="font-medium hover:text-brand">{item.title}</Link>
                    <p className="line-clamp-2 text-muted-foreground">{item.remarks || `Status: ${item.status}`}</p>
                    <p className="text-xs text-muted-foreground">{formatDateTime(item.updated_at)}</p>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}

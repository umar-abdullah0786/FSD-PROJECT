import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, Clock, FileStack, Loader, RefreshCw, XCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import PageHeader from '@/components/common/PageHeader';
import StatusBadge from '@/components/common/StatusBadge';
import { EmptyState, ErrorState, Loading } from '@/components/common/States';
import { CategoryChart, DepartmentChart, StatusChart, TrendChart } from '@/features/analytics/Charts';
import { useFetch } from '@/hooks/useFetch';
import { adminService } from '@/services/adminService';
import { formatDate } from '@/utils/format';

const load = async () => {
  const [stats, recent] = await Promise.all([adminService.dashboard(), adminService.complaints({ limit: 6 })]);
  return { ...stats, recent: recent.items };
};

const Panel = ({ title, note, empty, children, className }) => (
  <Card className={className}>
    <CardHeader><CardTitle>{title}</CardTitle>{note && <span className="text-xs text-muted-foreground">{note}</span>}</CardHeader>
    <CardContent>{empty ? <EmptyState title="No data yet" description="This chart fills in as complaints are recorded." /> : children}</CardContent>
  </Card>
);

export default function DashboardPage() {
  const { data, error, loading, reload } = useFetch(load);

  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (loading && !data) return <Loading label="Loading analytics…" />;

  const empty = data.totals.all === 0;
  const stats = [
    ['Total Complaints', data.totals.all, FileStack, 'text-navy', ''],
    ['Pending', data.totals.Pending, Clock, 'text-warning', 'Pending'],
    ['In Progress', data.totals['In Progress'], Loader, 'text-brand', 'In Progress'],
    ['Resolved', data.totals.Resolved, CheckCircle2, 'text-success', 'Resolved'],
    ['Rejected', data.totals.Rejected, XCircle, 'text-danger', 'Rejected'],
  ];

  return (
    <>
      <PageHeader
        title="Analytics overview"
        description={data.averageResolutionHours === null ? 'No resolved complaints yet.' : `Average resolution time: ${data.averageResolutionHours} hours`}
      >
        <Button variant="outline" onClick={reload} disabled={loading}><RefreshCw className={loading ? 'animate-spin' : ''} /> Refresh</Button>
      </PageHeader>

      {data.needsReview > 0 && (
        <Link to="/admin/complaints?categoryId=review" className="mb-4 flex items-center gap-2 rounded-lg border border-warning/40 bg-warning/10 px-4 py-3 font-medium">
          <AlertTriangle className="size-4 text-warning" />
          {data.needsReview} open complaint{data.needsReview === 1 ? '' : 's'} waiting for manual classification. Review now →
        </Link>
      )}

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        {stats.map(([label, value, Icon, color, status]) => (
          <Link key={label} to={`/admin/complaints${status ? `?status=${encodeURIComponent(status)}` : ''}`}>
            <Card className="flex items-center gap-3 p-4 transition-shadow hover:shadow-pop">
              <span className="flex size-10 items-center justify-center rounded-md bg-muted"><Icon className={`size-5 ${color}`} /></span>
              <span><span className="block text-2xl font-bold leading-tight tabular-nums">{value}</span><span className="text-xs text-muted-foreground">{label}</span></span>
            </Card>
          </Link>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Panel title="Status distribution" empty={empty}><StatusChart data={data.byStatus} /></Panel>
        <Panel title="Complaints by category" empty={empty}><CategoryChart data={data.byCategory} /></Panel>
        <Panel title="Department-wise complaints" empty={empty}><DepartmentChart data={data.byDepartment} /></Panel>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Panel title="Submission trend" note="Last 30 days" empty={empty}><TrendChart data={data.trends} dataKey="submitted" name="Submitted" color="#2878E5" /></Panel>
        <Panel title="Resolution trend" note="Last 30 days" empty={empty}><TrendChart data={data.trends} dataKey="resolved" name="Resolved" color="#20A779" /></Panel>
      </div>

      <Card className="mt-4">
        <CardHeader><CardTitle>Latest complaints</CardTitle><Button asChild variant="link" size="sm"><Link to="/admin/complaints">Manage all</Link></Button></CardHeader>
        {data.recent.length === 0 ? <EmptyState title="No complaints yet" description="New submissions will appear here." /> : (
          <ul className="divide-y">
            {data.recent.map((c) => (
              <li key={c.id}>
                <Link to={`/admin/complaints/${c.id}`} className="flex items-center justify-between gap-3 px-5 py-3 hover:bg-muted/50">
                  <div className="min-w-0">
                    <p className="truncate font-medium">{c.title}</p>
                    <p className="truncate text-xs text-muted-foreground">{c.reference_no} · {c.student_name} · {c.department || 'Manual Review'} · {formatDate(c.created_at)}</p>
                  </div>
                  <StatusBadge status={c.status} />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </>
  );
}

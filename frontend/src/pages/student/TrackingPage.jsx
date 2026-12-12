import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Search, X } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import PageHeader from '@/components/common/PageHeader';
import StatusBadge from '@/components/common/StatusBadge';
import { EmptyState, ErrorState, Loading } from '@/components/common/States';
import { useFetch } from '@/hooks/useFetch';
import { complaintService } from '@/services/complaintService';
import { cn } from '@/lib/utils';
import { formatDate } from '@/utils/format';

function Progress({ status }) {
  const rejected = status === 'Rejected';
  const stages = rejected ? ['Pending', 'Rejected'] : ['Pending', 'In Progress', 'Resolved'];
  const current = stages.indexOf(status);
  return (
    <ol className="flex items-center">
      {stages.map((stage, index) => (
        <li key={stage} className={cn('flex items-center', index > 0 && 'flex-1')}>
          {index > 0 && <span className={cn('mx-2 h-0.5 flex-1', index <= current ? (rejected ? 'bg-danger' : 'bg-brand') : 'bg-border')} />}
          <span className={cn('flex size-6 items-center justify-center rounded-full border text-white', index <= current ? (stage === 'Rejected' ? 'border-danger bg-danger' : 'border-brand bg-brand') : 'bg-white')}>
            {index <= current && (stage === 'Rejected' ? <X className="size-3.5" /> : <Check className="size-3.5" />)}
          </span>
          <span className="ml-1.5 text-xs">{stage}</span>
        </li>
      ))}
    </ol>
  );
}

export default function TrackingPage() {
  const [term, setTerm] = useState('');
  const [search, setSearch] = useState('');
  const { data, error, loading, reload } = useFetch(
    () => complaintService.mine({ search, sort: 'updated_at', limit: 20 }),
    [search],
  );

  return (
    <>
      <PageHeader title="Complaint tracking" description="Your 20 most recently updated complaints." />
      <form onSubmit={(e) => { e.preventDefault(); setSearch(term.trim()); }} role="search" className="mb-4 flex max-w-md gap-2">
        <Input value={term} onChange={(e) => setTerm(e.target.value)} aria-label="Reference number" placeholder="Reference number, e.g. CF-2026-000001" />
        <Button type="submit"><Search /> Track</Button>
      </form>
      {error ? <ErrorState message={error} onRetry={reload} /> : loading ? <Loading /> : data.items.length === 0 ? (
        <Card><EmptyState title="No complaints found" description={search ? 'Check the reference number and try again.' : 'Submit a complaint to start tracking it.'} /></Card>
      ) : (
        <div className="space-y-3">
          {data.items.map((c) => (
            <Card key={c.id} className="p-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="break-words font-semibold">{c.title}</p>
                  <p className="text-xs text-muted-foreground">{c.reference_no} · {c.department || 'Manual Review'} · Updated {formatDate(c.updated_at)}</p>
                </div>
                <StatusBadge status={c.status} />
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-64 max-w-md flex-1"><Progress status={c.status} /></div>
                <Button asChild size="sm" variant="outline"><Link to={`/student/complaints/${c.id}`}>View history</Link></Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </>
  );
}

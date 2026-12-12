import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import StatusBadge from '@/components/common/StatusBadge';
import { EmptyState, ErrorState, Loading } from '@/components/common/States';
import { useFetch } from '@/hooks/useFetch';
import { complaintService } from '@/services/complaintService';
import { STATUSES } from '@/constants';
import { formatDate } from '@/utils/format';

const FILTER_KEYS = ['search', 'status', 'categoryId', 'department', 'from', 'to'];

/** Data table with server-side search, filters, sorting and pagination. State lives in the URL. */
export default function ComplaintTable({ load, basePath, admin }) {
  const [params, setParams] = useSearchParams();
  const query = Object.fromEntries(params);
  const [term, setTerm] = useState(query.search || '');
  const { data, error, loading, reload } = useFetch(() => load(query), [params.toString()]);
  const { data: meta } = useFetch(complaintService.categories);
  const categories = meta?.categories || [];
  const sort = query.sort || 'created_at';
  const order = query.order || 'desc';
  const filtered = FILTER_KEYS.some((key) => query[key]);

  const update = (changes) =>
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (!('page' in changes)) next.delete('page');
        Object.entries(changes).forEach(([key, value]) =>
          value && value !== 'all' ? next.set(key, value) : next.delete(key),
        );
        return next;
      },
      { replace: true },
    );

  useEffect(() => {
    setTerm(query.search || '');
  }, [query.search]);
  useEffect(() => {
    if (term === (query.search || '')) return undefined;
    const timer = setTimeout(() => update({ search: term }), 350);
    return () => clearTimeout(timer);
  }, [term]); // eslint-disable-line react-hooks/exhaustive-deps

  const toggleSort = (key) => update({ sort: key, order: sort === key && order === 'desc' ? 'asc' : 'desc' });

  const SortHeader = ({ column, children }) => {
    const Icon = sort !== column ? ArrowUpDown : order === 'asc' ? ArrowUp : ArrowDown;
    return (
      <th aria-sort={sort === column ? (order === 'asc' ? 'ascending' : 'descending') : 'none'} className="px-4 py-3">
        <button type="button" onClick={() => toggleSort(column)} className="inline-flex items-center gap-1 uppercase hover:text-ink">
          {children} <Icon className="size-3.5" />
        </button>
      </th>
    );
  };

  const items = data?.items || [];

  return (
    <Card>
      <div className="grid gap-2 border-b p-3 sm:grid-cols-2 xl:grid-cols-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={term} onChange={(e) => setTerm(e.target.value)} aria-label="Search" placeholder={admin ? 'Title, ID, location, student' : 'Title, ID or location'} className="pl-9" />
        </div>
        <Select label="Filter by status" value={query.status || 'all'} onValueChange={(status) => update({ status })}
          options={[{ value: 'all', label: 'All statuses' }, ...STATUSES.map((s) => ({ value: s, label: s }))]} />
        <Select label="Filter by category" value={query.categoryId || 'all'} onValueChange={(categoryId) => update({ categoryId })}
          options={[{ value: 'all', label: 'All categories' }, ...categories.map((c) => ({ value: String(c.id), label: c.name })), { value: 'review', label: 'Manual Review' }]} />
        <Select label="Filter by department" value={query.department || 'all'} onValueChange={(department) => update({ department })}
          options={[{ value: 'all', label: 'All departments' }, ...categories.map((c) => ({ value: c.department, label: c.department }))]} />
        <label className="flex items-center gap-2 text-muted-foreground">
          <span className="w-10">From</span>
          <Input type="date" value={query.from || ''} max={query.to} onChange={(e) => update({ from: e.target.value })} />
        </label>
        <label className="flex items-center gap-2 text-muted-foreground">
          <span className="w-10">To</span>
          <Input type="date" value={query.to || ''} min={query.from} onChange={(e) => update({ to: e.target.value })} />
        </label>
        <Select label="Sort order" value={`${sort}:${order}`} onValueChange={(v) => { const [s, o] = v.split(':'); update({ sort: s, order: o }); }}
          options={[
            { value: 'created_at:desc', label: 'Newest first' }, { value: 'created_at:asc', label: 'Oldest first' },
            { value: 'updated_at:desc', label: 'Recently updated' }, { value: 'updated_at:asc', label: 'Least recently updated' },
            { value: 'title:asc', label: 'Title A–Z' }, { value: 'title:desc', label: 'Title Z–A' },
            { value: 'status:asc', label: 'Status: Pending first' }, { value: 'status:desc', label: 'Status: Rejected first' },
          ]} />
        {filtered && <Button variant="ghost" className="justify-self-start" onClick={() => { setTerm(''); setParams({}, { replace: true }); }}><X /> Clear filters</Button>}
      </div>

      {error ? <ErrorState message={error} onRetry={reload} /> : loading && !data ? <Loading /> : items.length === 0 ? (
        <EmptyState
          title={filtered ? 'No matching complaints' : 'No complaints yet'}
          description={filtered ? 'Try a different search or clear the filters.' : 'Submitted complaints will appear here.'}
          action={!filtered && !admin && <Button asChild><Link to="/student/submit">Submit a complaint</Link></Button>}
        />
      ) : (
        <div className={loading ? 'opacity-60' : ''}>
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full text-left">
              <thead className="border-b bg-muted/60 text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-4 py-3">Complaint ID</th>
                  <SortHeader column="title">Title</SortHeader>
                  <th className="px-4 py-3">Category / Department</th>
                  <SortHeader column="created_at">Submitted</SortHeader>
                  <SortHeader column="status">Status</SortHeader>
                  <SortHeader column="updated_at">Updated</SortHeader>
                  <th className="px-4 py-3"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {items.map((c) => (
                  <tr key={c.id} className="hover:bg-muted/40">
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-xs">{c.reference_no}</td>
                    <td className="max-w-64 px-4 py-3">
                      <p className="truncate font-medium">{c.title}</p>
                      {admin && <p className="truncate text-xs text-muted-foreground">{c.student_name}</p>}
                    </td>
                    <td className="px-4 py-3">
                      <p>{c.category || 'Manual Review'}</p>
                      <p className="text-xs text-muted-foreground">{c.department || 'Not assigned'}</p>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">{formatDate(c.created_at)}</td>
                    <td className="px-4 py-3"><StatusBadge status={c.status} /></td>
                    <td className="whitespace-nowrap px-4 py-3">{formatDate(c.updated_at)}</td>
                    <td className="px-4 py-3 text-right">
                      <Button asChild size="sm" variant="outline"><Link to={`${basePath}/${c.id}`}>View details</Link></Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="divide-y md:hidden">
            {items.map((c) => (
              <li key={c.id}>
                <Link to={`${basePath}/${c.id}`} className="block space-y-2 p-4 active:bg-muted">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-muted-foreground">{c.reference_no}</span>
                    <StatusBadge status={c.status} />
                  </div>
                  <p className="break-words font-semibold">{c.title}</p>
                  <p className="text-xs text-muted-foreground">{c.category || 'Manual Review'} · {c.department || 'Not assigned'}</p>
                  <p className="text-xs text-muted-foreground">Submitted {formatDate(c.created_at)} · Updated {formatDate(c.updated_at)}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {data && data.total > 0 && (
        <div className="flex items-center justify-between gap-2 border-t px-4 py-3 text-muted-foreground">
          <span>{data.total} complaint{data.total === 1 ? '' : 's'} · Page {data.page} of {data.pages}</span>
          <div className="flex gap-2">
            <Button size="icon" variant="outline" aria-label="Previous page" disabled={data.page <= 1} onClick={() => update({ page: String(data.page - 1) })}><ChevronLeft /></Button>
            <Button size="icon" variant="outline" aria-label="Next page" disabled={data.page >= data.pages} onClick={() => update({ page: String(data.page + 1) })}><ChevronRight /></Button>
          </div>
        </div>
      )}
    </Card>
  );
}

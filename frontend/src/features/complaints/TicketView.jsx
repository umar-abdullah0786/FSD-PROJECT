import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import StatusBadge from '@/components/common/StatusBadge';
import Timeline from './Timeline';
import { formatDateTime } from '@/utils/format';

const Property = ({ label, children }) => (
  <div className="flex justify-between gap-4 py-2">
    <dt className="text-muted-foreground">{label}</dt>
    <dd className="min-w-0 break-words text-right font-medium">{children}</dd>
  </div>
);

/** Issue-tracker layout shared by students and administrators. `aside` adds admin controls. */
export default function TicketView({ complaint, history, backTo, backLabel, aside, showStudent }) {
  const remarks = history.filter((entry) => entry.updated_by_role === 'admin' && entry.remarks).reverse();

  return (
    <>
      <Link to={backTo} className="mb-3 inline-flex items-center gap-1.5 text-muted-foreground hover:text-ink">
        <ArrowLeft className="size-4" /> {backLabel}
      </Link>
      <div className="mb-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-muted-foreground">{complaint.reference_no}</span>
          <StatusBadge status={complaint.status} />
        </div>
        <h1 className="mt-1.5 break-words text-xl font-bold tracking-tight">{complaint.title}</h1>
      </div>

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-5">
          <Card>
            <CardHeader><CardTitle>Description</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <p className="whitespace-pre-wrap break-words leading-6">{complaint.description}</p>
              {complaint.additional_details && (
                <div>
                  <p className="mb-1 font-semibold">Additional details</p>
                  <p className="whitespace-pre-wrap break-words leading-6">{complaint.additional_details}</p>
                </div>
              )}
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Classification explanation</CardTitle></CardHeader>
            <CardContent>
              <p>{complaint.explanation}</p>
              <p className="mt-2 text-muted-foreground">
                Original suggestion: {complaint.suggested_category || 'Manual Review'}
                {complaint.matched_keywords && ` · Matched: ${complaint.matched_keywords}`}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Update timeline</CardTitle></CardHeader>
            <CardContent><Timeline history={history} /></CardContent>
          </Card>
        </div>

        <div className="space-y-5">
          {aside}
          <Card>
            <CardHeader><CardTitle>Details</CardTitle></CardHeader>
            <CardContent className="py-2">
              <dl className="divide-y">
                {showStudent && <Property label="Student">{complaint.student_name}<br /><span className="text-xs font-normal">{complaint.student_email}</span></Property>}
                <Property label="Category">{complaint.category || 'Manual Review'}</Property>
                <Property label="Department">{complaint.department || 'Not assigned'}</Property>
                <Property label="Location">{complaint.location}</Property>
                <Property label="Submitted">{formatDateTime(complaint.created_at)}</Property>
                <Property label="Last updated">{formatDateTime(complaint.updated_at)}</Property>
              </dl>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Administrator remarks</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {remarks.length === 0 && <p className="text-muted-foreground">No remarks yet.</p>}
              {remarks.map((entry) => (
                <blockquote key={entry.id} className="border-l-2 border-brand pl-3">
                  <p className="break-words">{entry.remarks}</p>
                  <footer className="mt-1 text-xs text-muted-foreground">{formatDateTime(entry.updated_at)}</footer>
                </blockquote>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}

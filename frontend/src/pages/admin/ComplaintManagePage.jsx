import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/input';
import Field from '@/components/common/Field';
import { Alert, ErrorState, Loading } from '@/components/common/States';
import TicketView from '@/features/complaints/TicketView';
import { useFetch } from '@/hooks/useFetch';
import { adminService } from '@/services/adminService';
import { complaintService } from '@/services/complaintService';
import { STATUSES } from '@/constants';

/** One admin action card with its own saving, success and error state. */
function ActionForm({ title, submitLabel, onSave, children }) {
  const [remarks, setRemarks] = useState('');
  const [message, setMessage] = useState(null);
  const [saving, setSaving] = useState(false);
  const id = `${title.replace(/\s/g, '-')}-remarks`;

  const submit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      await onSave(remarks.trim());
      setRemarks('');
      setMessage({ type: 'success', text: 'Saved and added to the timeline.' });
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card>
      <CardHeader><CardTitle>{title}</CardTitle></CardHeader>
      <CardContent>
        <form onSubmit={submit} className="space-y-3">
          {children}
          <Field id={id} label="Remarks" hint="Visible to the student.">
            <Textarea id={id} value={remarks} maxLength={1000} onChange={(e) => setRemarks(e.target.value)} />
          </Field>
          {message && <Alert type={message.type}>{message.text}</Alert>}
          <Button type="submit" className="w-full" disabled={saving}>{saving && <Loader2 className="animate-spin" />} {submitLabel}</Button>
        </form>
      </CardContent>
    </Card>
  );
}

function Controls({ complaint, categories, onChange }) {
  const [status, setStatus] = useState(complaint.status);
  const [categoryId, setCategoryId] = useState(String(complaint.category_id || 'review'));
  const [department, setDepartment] = useState(complaint.assigned_department || 'default');
  const selected = categories.find((c) => String(c.id) === categoryId);

  return (
    <>
      <ActionForm title="Update status" submitLabel="Save status"
        onSave={async (remarks) => onChange(await adminService.updateStatus(complaint.id, { status, remarks }))}>
        <Select label="Status" value={status} onValueChange={setStatus} options={STATUSES.map((s) => ({ value: s, label: s }))} />
      </ActionForm>
      <ActionForm title="Correct classification" submitLabel="Save routing"
        onSave={async (remarks) => onChange(await adminService.updateCategory(complaint.id, {
          categoryId: categoryId === 'review' ? null : Number(categoryId),
          department: department === 'default' ? '' : department,
          remarks,
        }))}>
        <Field id="category" label="Category">
          <Select label="Category" value={categoryId} onValueChange={(v) => { setCategoryId(v); setDepartment('default'); }}
            options={[...categories.map((c) => ({ value: String(c.id), label: c.name })), { value: 'review', label: 'Manual Review' }]} />
        </Field>
        <Field id="department" label="Responsible department">
          <Select label="Responsible department" value={department} onValueChange={setDepartment}
            options={[
              { value: 'default', label: selected ? `${selected.department} (default)` : 'Not assigned' },
              ...categories.filter((c) => c.id !== selected?.id).map((c) => ({ value: c.department, label: c.department })),
            ]} />
        </Field>
      </ActionForm>
    </>
  );
}

export default function ComplaintManagePage() {
  const { id } = useParams();
  const { data, error, loading, reload, setData } = useFetch(async () => {
    const [detail, meta] = await Promise.all([adminService.complaint(id), complaintService.categories()]);
    return { ...detail, categories: meta.categories };
  }, [id]);

  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (loading || String(data.complaint.id) !== id) return <Loading />;

  return (
    <TicketView
      showStudent
      complaint={data.complaint}
      history={data.history}
      backTo="/admin/complaints"
      backLabel="All complaints"
      aside={<Controls key={id} complaint={data.complaint} categories={data.categories} onChange={(detail) => setData({ ...detail, categories: data.categories })} />}
    />
  );
}

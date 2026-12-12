import PageHeader from '@/components/common/PageHeader';
import ComplaintTable from '@/features/complaints/ComplaintTable';
import { adminService } from '@/services/adminService';

export default function ComplaintsPage() {
  return (
    <>
      <PageHeader title="Complaint management" description="Review classifications, correct routing and update progress." />
      <ComplaintTable admin load={adminService.complaints} basePath="/admin/complaints" />
    </>
  );
}

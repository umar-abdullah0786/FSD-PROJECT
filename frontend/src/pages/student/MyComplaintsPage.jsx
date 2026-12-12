import PageHeader from '@/components/common/PageHeader';
import ComplaintTable from '@/features/complaints/ComplaintTable';
import { complaintService } from '@/services/complaintService';

export default function MyComplaintsPage() {
  return (
    <>
      <PageHeader title="My complaints" description="Search, filter and open any complaint you have submitted." />
      <ComplaintTable load={complaintService.mine} basePath="/student/complaints" />
    </>
  );
}

import { useParams } from 'react-router-dom';
import TicketView from '@/features/complaints/TicketView';
import { ErrorState, Loading } from '@/components/common/States';
import { useFetch } from '@/hooks/useFetch';
import { complaintService } from '@/services/complaintService';

export default function ComplaintDetailsPage() {
  const { id } = useParams();
  const { data, error, loading, reload } = useFetch(async () => {
    const [detail, log] = await Promise.all([complaintService.get(id), complaintService.history(id)]);
    return { complaint: detail.complaint, history: log.history };
  }, [id]);

  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (loading) return <Loading />;
  return <TicketView {...data} backTo="/student/complaints" backLabel="My complaints" />;
}

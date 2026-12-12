import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 p-4 text-center">
      <p className="text-5xl font-bold text-brand">404</p>
      <h1 className="text-lg font-semibold">This page does not exist.</h1>
      <Button asChild><Link to="/">Back to home</Link></Button>
    </div>
  );
}

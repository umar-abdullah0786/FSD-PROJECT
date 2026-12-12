import { Sparkles, UserSearch } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SuggestionCard({ result }) {
  const review = result.needsReview;
  const Icon = review ? UserSearch : Sparkles;
  return (
    <div className={cn('rounded-lg border p-4', review ? 'border-warning/40 bg-warning/5' : 'border-brand/30 bg-brand/5')}>
      <div className="flex items-start gap-3">
        <Icon className={cn('mt-0.5 size-5 shrink-0', review ? 'text-warning' : 'text-brand')} />
        <div className="min-w-0">
          <p className="font-semibold">{review ? 'Manual Review' : `${result.category} → ${result.department}`}</p>
          <p className="mt-1 text-muted-foreground">{result.explanation}</p>
          {result.matchedKeywords.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {result.matchedKeywords.map((word) => (
                <span key={word} className="rounded-sm border bg-white px-2 py-0.5 font-mono text-xs">{word}</span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

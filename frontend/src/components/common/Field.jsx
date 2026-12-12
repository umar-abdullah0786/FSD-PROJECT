import * as Label from '@radix-ui/react-label';

export default function Field({ id, label, error, hint, optional, children }) {
  return (
    <div className="space-y-1.5">
      <Label.Root htmlFor={id} className="block text-sm font-medium">
        {label} {optional && <span className="font-normal text-muted-foreground">(optional)</span>}
      </Label.Root>
      {children}
      {error ? (
        <p role="alert" className="text-xs text-[#A8323B]">{error}</p>
      ) : (
        hint && <p className="text-xs text-muted-foreground">{hint}</p>
      )}
    </div>
  );
}

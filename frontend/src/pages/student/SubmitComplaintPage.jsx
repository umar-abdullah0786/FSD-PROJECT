import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Loader2, Send } from 'lucide-react';
import { z } from 'zod';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input, Textarea } from '@/components/ui/input';
import Field from '@/components/common/Field';
import PageHeader from '@/components/common/PageHeader';
import { Alert } from '@/components/common/States';
import SuggestionCard from '@/features/classification/SuggestionCard';
import { complaintService } from '@/services/complaintService';
import { cn } from '@/lib/utils';

const between = (label, min, max) =>
  z.string().trim().min(min, `${label} needs at least ${min} characters.`).max(max, `${label} allows ${max} characters.`);

const schema = z.object({
  title: between('Title', 5, 150),
  description: between('Description', 20, 3000),
  location: between('Location', 3, 150),
  additionalDetails: z.string().trim().max(1000, 'Additional details allows 1000 characters.'),
});

const STEPS = ['Problem', 'Location', 'Review'];
const STEP_FIELDS = [['title', 'description'], ['location', 'additionalDetails']];
const EMPTY = { title: '', description: '', location: '', additionalDetails: '' };

export default function SubmitComplaintPage() {
  const [step, setStep] = useState(0);
  const [suggestion, setSuggestion] = useState(null);
  const [created, setCreated] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const { register, handleSubmit, trigger, getValues, reset, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: EMPTY,
  });

  const next = async () => {
    setError('');
    if (!(await trigger(STEP_FIELDS[step]))) return;
    if (step === 1) {
      setBusy(true);
      try {
        const { title, description } = getValues();
        setSuggestion(await complaintService.suggest({ title, description }));
      } catch (err) {
        setError(err.message);
        return;
      } finally {
        setBusy(false);
      }
    }
    setStep(step + 1);
  };

  const submit = async (values) => {
    setError('');
    setBusy(true);
    try {
      setCreated(await complaintService.create(values));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  // Enter in a text input moves to the next step instead of submitting early.
  const onFormSubmit = (event) => {
    if (step < 2) {
      event.preventDefault();
      next();
    } else {
      handleSubmit(submit)(event);
    }
  };

  const startOver = () => {
    reset(EMPTY);
    setStep(0);
    setCreated(null);
    setSuggestion(null);
  };

  if (created) {
    const { classification } = created;
    return (
      <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="mx-auto max-w-xl">
        <Card className="p-8 text-center">
          <CheckCircle2 className="mx-auto size-14 text-success" />
          <h1 className="mt-4 text-xl font-bold">Complaint submitted</h1>
          <p className="mt-1 text-muted-foreground">Keep this reference number:</p>
          <p className="mx-auto mt-3 w-fit rounded-md border border-dashed bg-muted px-5 py-2 font-mono text-lg font-semibold">{created.reference_no}</p>
          <p className="mt-4">
            Status: <b>Pending</b> · {classification.needsReview ? 'Waiting for manual review' : <>Routed to <b>{classification.department}</b></>}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <Button asChild><Link to={`/student/complaints/${created.id}`}>Track this complaint</Link></Button>
            <Button variant="outline" onClick={startOver}>Submit another</Button>
          </div>
        </Card>
      </motion.div>
    );
  }

  const values = getValues();
  const input = (id, label, Component, props = {}) => (
    <Field id={id} label={label} error={errors[id]?.message} hint={props.hint} optional={props.optional}>
      <Component id={id} placeholder={props.placeholder} className={props.className} aria-invalid={!!errors[id]} {...register(id)} />
    </Field>
  );

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader title="Submit a complaint" description="Three short steps. You can review the suggested department before sending." />
      <ol className="mb-5 flex items-center">
        {STEPS.map((label, index) => (
          <li key={label} aria-current={index === step ? 'step' : undefined} className={cn('flex items-center', index < STEPS.length - 1 && 'flex-1')}>
            <span className={cn('flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold', index < step && 'border-success bg-success text-white', index === step && 'border-brand bg-brand text-white', index > step && 'bg-white text-muted-foreground')}>
              {index < step ? <Check className="size-4" /> : index + 1}
            </span>
            <span className={cn('ml-2 text-sm', index === step ? 'font-semibold' : 'text-muted-foreground')}>{label}</span>
            {index < STEPS.length - 1 && <span className="mx-3 h-px flex-1 bg-border" />}
          </li>
        ))}
      </ol>

      <Card>
        <CardContent>
          <form onSubmit={onFormSubmit} noValidate className="space-y-4">
            <Alert>{error}</Alert>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={step} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.15 }} className="space-y-4">
                {step === 0 && (
                  <>
                    {input('title', 'Complaint title', Input, { placeholder: 'e.g. WiFi not working in the library' })}
                    {input('description', 'Complaint description', Textarea, { className: 'min-h-36', placeholder: 'What happened, since when, and how does it affect you?', hint: 'The words you use here drive the category suggestion.' })}
                  </>
                )}
                {step === 1 && (
                  <>
                    {input('location', 'Complaint location', Input, { placeholder: 'e.g. Block C, Room 204' })}
                    {input('additionalDetails', 'Additional details', Textarea, { optional: true })}
                  </>
                )}
                {step === 2 && suggestion && (
                  <>
                    <SuggestionCard result={suggestion} />
                    <dl className="divide-y rounded-lg border">
                      {[['Title', values.title], ['Description', values.description], ['Location', values.location], ['Additional details', values.additionalDetails || '—']].map(([label, value]) => (
                        <div key={label} className="grid gap-1 px-4 py-3 sm:grid-cols-[140px_1fr]">
                          <dt className="text-muted-foreground">{label}</dt>
                          <dd className="min-w-0 whitespace-pre-wrap break-words">{value}</dd>
                        </div>
                      ))}
                    </dl>
                    <p className="text-xs text-muted-foreground">An administrator can correct the category after submission.</p>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
            <div className="flex justify-between border-t pt-4">
              <Button variant="ghost" onClick={() => setStep(step - 1)} disabled={step === 0 || busy}><ArrowLeft /> Back</Button>
              <Button type="submit" disabled={busy}>
                {busy && <Loader2 className="animate-spin" />}
                {step < 2 ? <>Continue <ArrowRight /></> : <>Submit complaint <Send /></>}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

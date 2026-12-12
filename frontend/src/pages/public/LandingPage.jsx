import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BarChart3, Building2, FileText, History, Lock, PencilLine, Plus, Route, Sparkles, UserCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';

const FEATURES = [
  [FileText, 'One place to report', 'Students file every issue through a guided form and receive a unique reference number.'],
  [Sparkles, 'Explainable suggestions', 'Keyword rules suggest a category and show exactly which words led to it.'],
  [Route, 'Department routing', 'Each category maps to a responsible office. Unclear cases go to manual review.'],
  [History, 'Complete history', 'Every status change, remark and routing correction is recorded in a timeline.'],
  [BarChart3, 'Live analytics', 'Status, category, department and trend charts are calculated from stored records.'],
  [Lock, 'Role-based access', 'Students see their own complaints. Administrators manage the whole queue.'],
];
const STEPS = [
  ['Describe the problem', 'Title, description and location.'],
  ['Review the suggestion', 'See the category, department and matched words.'],
  ['Submit', 'The complaint is stored as Pending with a reference number.'],
  ['Follow progress', 'Read status changes and remarks as they happen.'],
];
const WORKFLOW = [
  ['Pending', '#E8A33A', 'Received and waiting for review.'],
  ['In Progress', '#2878E5', 'The department is working on it.'],
  ['Resolved', '#20A779', 'Fixed, with remarks for the student.'],
  ['Rejected', '#DC525C', 'Closed with a written reason.'],
];
const BENEFITS = [
  [Building2, 'Clear ownership', 'Every complaint has a visible responsible office, so issues do not drift between desks.'],
  [UserCheck, 'Accountability', 'Each change is saved with who made it and when.'],
  [PencilLine, 'Staff stay in control', 'Administrators can correct any automatic suggestion before or during handling.'],
];
const FAQ = [
  ['Is the classification a machine-learning model?', 'No. It is a transparent set of keyword rules. It shows the words it matched, and it asks for manual review when the evidence is weak or tied.'],
  ['What if the suggested category is wrong?', 'An administrator can change the category or the responsible department. The change is recorded in the complaint history.'],
  ['Who can see my complaint?', 'You and the administrators. Other students cannot open it.'],
  ['How do I get an administrator account?', 'Public registration only creates student accounts. Administrator accounts are created by whoever runs the system.'],
];

const reveal = { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.45 } };

const Section = ({ id, title, lead, children, tinted }) => (
  <section id={id} className={`scroll-mt-16 py-16 sm:py-20 ${tinted ? 'bg-background' : ''}`}>
    <div className="mx-auto max-w-6xl px-4">
      <motion.div {...reveal} className="mb-10 max-w-2xl">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
        {lead && <p className="mt-3 text-base text-muted-foreground">{lead}</p>}
      </motion.div>
      {children}
    </div>
  </section>
);

function ProductPreview() {
  const rows = [['WiFi unavailable in library', 'IT Support', 'In Progress', '#2878E5'], ['Fee challan incorrect', 'Accounts Office', 'Pending', '#E8A33A'], ['No water in Block B', 'Hostel Management', 'Resolved', '#20A779']];
  return (
    <figure className="mx-auto max-w-4xl">
      <div className="overflow-hidden rounded-lg border border-white/15 bg-white text-left text-ink shadow-[0_30px_80px_-20px_rgba(53,199,232,0.35)]">
        <div className="flex gap-1.5 border-b bg-muted px-4 py-2.5">{[0, 1, 2].map((i) => <span key={i} className="size-2.5 rounded-full bg-slate-300" />)}</div>
        <div className="grid sm:grid-cols-[150px_1fr]">
          <div className="hidden space-y-2 bg-navy-soft p-4 sm:block">{[80, 60, 70, 50].map((w, i) => <div key={i} className={`h-2.5 rounded ${i ? 'bg-white/20' : 'bg-cyan'}`} style={{ width: `${w}%` }} />)}</div>
          <div className="p-4">
            <div className="grid grid-cols-3 gap-2">
              {[['Pending', 8], ['In Progress', 5], ['Resolved', 21]].map(([label, value]) => (
                <div key={label} className="rounded-md border p-3"><p className="text-xs text-muted-foreground">{label}</p><p className="text-xl font-bold">{value}</p></div>
              ))}
            </div>
            <div className="mt-3 divide-y rounded-md border">
              {rows.map(([title, dept, status, color]) => (
                <div key={title} className="flex items-center justify-between gap-2 px-3 py-2.5">
                  <div className="min-w-0"><p className="truncate font-medium">{title}</p><p className="text-xs text-muted-foreground">{dept}</p></div>
                  <span className="flex shrink-0 items-center gap-1.5 text-xs"><span className="size-2 rounded-full" style={{ background: color }} />{status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-xs text-slate-400">Product preview with illustrative data</figcaption>
    </figure>
  );
}

export default function LandingPage() {
  return (
    <main>
      <section className="overflow-hidden bg-navy bg-[radial-gradient(70%_55%_at_50%_0%,rgba(40,120,229,0.4),transparent)] px-4 pb-16 pt-16 text-center text-white sm:pt-24">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="mx-auto max-w-3xl text-4xl font-bold leading-[1.1] tracking-tight sm:text-6xl">University Issues Deserve Better Solutions.</h1>
          <p className="mx-auto mt-6 max-w-2xl text-base text-slate-300 sm:text-lg">CampusFlow brings student complaints, intelligent classification, department routing and resolution tracking into one organized platform.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg"><Link to="/register">Get Started <ArrowRight /></Link></Button>
            <Button asChild size="lg" variant="outline" className="border-white/25 bg-transparent text-white hover:bg-white/10"><a href="#features">Explore Platform</a></Button>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="mt-14">
          <ProductPreview />
        </motion.div>
      </section>

      <div className="border-b">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-8 text-center md:grid-cols-4">
          {[['7', 'complaint categories'], ['7', 'responsible departments'], ['4', 'tracked statuses'], ['100%', 'of status changes recorded']].map(([value, label]) => (
            <div key={label}><dt className="text-3xl font-bold text-brand">{value}</dt><dd className="mt-1 text-muted-foreground">{label}</dd></div>
          ))}
        </dl>
      </div>

      <Section id="features" title="Everything between “there is a problem” and “it is fixed”">
        <div className="grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(([Icon, title, text]) => (
            <div key={title} className="bg-white p-6 transition-colors hover:bg-background">
              <Icon className="size-5 text-brand" />
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mt-1.5 leading-6 text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="how" tinted title="How CampusFlow works" lead="Students need about a minute to file a complaint.">
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([title, text], index) => (
            <motion.li {...reveal} key={title} className="border-t-2 border-brand pt-4">
              <span className="font-mono text-xs text-brand">0{index + 1}</span>
              <h3 className="mt-2 font-semibold">{title}</h3>
              <p className="mt-1 text-muted-foreground">{text}</p>
            </motion.li>
          ))}
        </ol>
      </Section>

      <Section title="A complaint workflow everyone can follow">
        <ol className="grid gap-3 md:grid-cols-4">
          {WORKFLOW.map(([status, color, text]) => (
            <li key={status} className="rounded-lg border p-5">
              <p className="flex items-center gap-2 font-semibold"><span className="size-2.5 rounded-full" style={{ background: color }} />{status}</p>
              <p className="mt-2 text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="universities" tinted title="Built for universities and colleges">
        <div className="grid gap-4 md:grid-cols-3">
          {BENEFITS.map(([Icon, title, text]) => (
            <motion.div {...reveal} key={title} className="rounded-lg border bg-white p-6 shadow-card">
              <Icon className="size-6 text-brand" />
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mt-2 leading-6 text-muted-foreground">{text}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section id="faq" title="Frequently asked questions">
        <div className="max-w-3xl divide-y border-y">
          {FAQ.map(([question, answer]) => (
            <details key={question} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                {question}<Plus className="size-4 shrink-0 transition-transform group-open:rotate-45" />
              </summary>
              <p className="mt-2 leading-6 text-muted-foreground">{answer}</p>
            </details>
          ))}
        </div>
        <Button asChild size="lg" className="mt-8"><Link to="/register">Create a student account <ArrowRight /></Link></Button>
      </Section>
    </main>
  );
}

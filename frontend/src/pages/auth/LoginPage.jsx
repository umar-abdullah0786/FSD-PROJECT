import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { History, Loader2, LockKeyhole, Mail, ShieldCheck, Workflow } from 'lucide-react';
import Field from '@/components/common/Field';
import { Alert } from '@/components/common/States';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import PasswordInput from '@/features/authentication/PasswordInput';
import { loginSchema } from '@/features/authentication/schemas';
import { useAuth } from '@/context/AuthContext';

const FEATURES = [
  [Workflow, 'Complaints are routed to the responsible department'],
  [History, 'Every status change is kept in a timeline'],
  [ShieldCheck, 'Students see only their own complaints'],
];

export default function LoginPage({ portal }) {
  const { login } = useAuth();
  const [error, setError] = useState('');
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(loginSchema) });
  const admin = portal === 'admin';

  const onSubmit = async (values) => {
    setError('');
    try {
      await login({ ...values, portal });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 24, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="grid w-full max-w-[720px] overflow-hidden rounded-xl bg-white shadow-[0_24px_70px_rgba(3,18,38,0.28)] md:grid-cols-[48%_52%]"
    >
      <aside className="hidden flex-col justify-center px-8 py-10 md:flex lg:px-9">
        <h2 className="max-w-[280px] text-[31px] font-bold leading-[1.06] tracking-[-0.035em] text-[#10243A]">
          University issues<br className="hidden lg:block" /> deserve <span className="text-[#35C5E8]">better<br className="hidden lg:block" /> solutions.</span>
        </h2>
        <ul className="mt-8 space-y-5">
          {FEATURES.map(([Icon, text]) => (
            <motion.li
              key={text}
              whileHover={{ x: 4 }}
              transition={{ duration: 0.18 }}
              className="flex items-center gap-4 text-[13px] font-medium leading-[1.25] text-[#10243A]"
            >
              <motion.span
                whileHover={{ scale: 1.08, rotate: -3 }}
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#F0F7FC] text-[#2879E6]"
              >
                <Icon className="size-5" strokeWidth={1.9} />
              </motion.span>
              <span>{text}</span>
            </motion.li>
          ))}
        </ul>
      </aside>

      <div className="relative border-l-0 border-[#DCE7F3] px-6 py-8 sm:px-8 md:border-l md:px-8 lg:px-9">
        <h1 className="text-[27px] font-bold leading-tight tracking-[-0.025em] text-[#10243A]">
          {admin ? 'Administrator login' : 'Student login'}
        </h1>
        <p className="mt-2 text-[13px] text-[#2879E6]">
          {admin ? 'Restricted to authorised staff.' : 'Sign in to submit and track your complaints.'}
        </p>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
          <Alert>{error}</Alert>
          <Field id="email" label="Email" error={errors.email?.message}>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 z-10 size-4 -translate-y-1/2 text-[#2879E6]" strokeWidth={1.8} />
              <Input
                id="email"
                type="email"
                autoComplete="email"
                aria-invalid={!!errors.email}
                className="h-12 border-[#D8E3F0] bg-[#EAF1FC] pl-11 transition-all duration-200 focus-visible:border-[#2879E6] focus-visible:bg-white"
                {...register('email')}
              />
            </div>
          </Field>
          <Field id="password" label="Password" error={errors.password?.message}>
            <div className="relative">
              <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 z-10 size-4 -translate-y-1/2 text-[#2879E6]" strokeWidth={1.8} />
              <PasswordInput
                id="password"
                autoComplete="current-password"
                aria-invalid={!!errors.password}
                className="h-12 border-[#D8E3F0] bg-[#EAF1FC] pl-11 transition-all duration-200 focus-visible:border-[#2879E6] focus-visible:bg-white"
                {...register('password')}
              />
            </div>
          </Field>
          <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.99 }}>
            <Button
              type="submit"
              className="h-12 w-full rounded-md bg-[#2879E6] text-[15px] shadow-[0_8px_18px_rgba(40,121,230,0.18)] transition-all duration-200 hover:bg-[#1D63C4] hover:shadow-[0_10px_22px_rgba(40,121,230,0.26)]"
              size="lg"
              disabled={isSubmitting}
            >
              {isSubmitting && <Loader2 className="animate-spin" />}
              {isSubmitting ? 'Signing in…' : 'Sign in'}
            </Button>
          </motion.div>
        </form>

        <p className="mt-5 text-center text-xs text-[#667085]">
          {admin ? (
            <Link to="/login" className="font-medium text-[#2879E6] transition-colors hover:text-[#1D63C4]">Go to student login</Link>
          ) : (
            <>
              <span>New here?</span>
              {' '}
              <Link to="/register" className="font-medium text-[#2879E6] transition-colors hover:text-[#1D63C4]">Create an account</Link>
              {' · '}
              <Link to="/admin/login" className="font-medium text-[#2879E6] transition-colors hover:text-[#1D63C4]">Admin login</Link>
            </>
          )}
        </p>
      </div>
    </motion.section>
  );
}

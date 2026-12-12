import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2, LockKeyhole, Mail, UserRound, UserRoundPlus } from 'lucide-react';
import Field from '@/components/common/Field';
import { Alert } from '@/components/common/States';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import PasswordInput from '@/features/authentication/PasswordInput';
import { registerSchema } from '@/features/authentication/schemas';
import { useAuth } from '@/context/AuthContext';

export default function RegisterPage() {
  const { register: signUp } = useAuth();
  const [error, setError] = useState('');
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(registerSchema) });

  const onSubmit = async ({ name, email, password }) => {
    setError('');
    try {
      await signUp({ name, email, password });
    } catch (err) {
      setError(err.message);
    }
  };

  const field = (id, label, Component, props = {}) => (
    (() => {
      const Icon = props.icon;
      return (
        <Field id={id} label={label} error={errors[id]?.message} hint={props.hint}>
          <div className="relative">
            {Icon && (
              <Icon className="pointer-events-none absolute left-3.5 top-1/2 z-10 size-5 -translate-y-1/2 text-[#6679A6]" strokeWidth={1.8} />
            )}
            <Component
              id={id}
              aria-invalid={!!errors[id]}
              autoComplete={props.autoComplete}
              type={props.type}
              className={`${props.icon ? 'pl-11 ' : ''}h-12`}
              placeholder={props.placeholder}
              {...register(id)}
            />
          </div>
        </Field>
      );
    })()
  );

  return (
    <>
      <h1 className="text-[32px] font-bold leading-tight tracking-tight text-navy">Create your student account</h1>
      <p className="mt-2 text-[17px] text-[#6679A6]">Use your university email address.</p>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-9 space-y-5">
        <Alert>{error}</Alert>
        {field('name', 'Full name', Input, { autoComplete: 'name', placeholder: 'Enter your full name', icon: UserRound })}
        {field('email', 'Email', Input, { type: 'email', autoComplete: 'email', placeholder: 'Enter your university email', icon: Mail })}
        {field('password', 'Password', PasswordInput, { autoComplete: 'new-password', placeholder: 'Create a secure password', hint: 'At least 8 characters with a letter and a number.', icon: LockKeyhole })}
        {field('confirm', 'Confirm password', PasswordInput, { autoComplete: 'new-password', placeholder: 'Confirm your password', icon: LockKeyhole })}
        <Button type="submit" className="mt-1 h-14 w-full rounded-lg bg-[#2878E5] text-base hover:bg-[#1D63C4]" size="lg" disabled={isSubmitting}>
          {isSubmitting ? <Loader2 className="animate-spin" /> : <UserRoundPlus />} {isSubmitting ? 'Creating account…' : 'Create account'}
        </Button>
      </form>
      <p className="mt-7 text-center text-[15px] text-[#39445A]">Already registered? <Link to="/login" className="font-semibold text-[#2878E5]">Log in</Link></p>
    </>
  );
}

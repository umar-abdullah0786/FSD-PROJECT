import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import Field from '@/components/common/Field';
import { Alert } from '@/components/common/States';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import PasswordInput from '@/features/authentication/PasswordInput';
import { loginSchema } from '@/features/authentication/schemas';
import { useAuth } from '@/context/AuthContext';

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
    <>
      <h1 className="text-2xl font-bold tracking-tight">{admin ? 'Administrator login' : 'Student login'}</h1>
      <p className="mt-1.5 text-muted-foreground">{admin ? 'Restricted to authorised staff.' : 'Sign in to submit and track your complaints.'}</p>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-7 space-y-4">
        <Alert>{error}</Alert>
        <Field id="email" label="Email" error={errors.email?.message}>
          <Input id="email" type="email" autoComplete="email" aria-invalid={!!errors.email} {...register('email')} />
        </Field>
        <Field id="password" label="Password" error={errors.password?.message}>
          <PasswordInput id="password" autoComplete="current-password" aria-invalid={!!errors.password} {...register('password')} />
        </Field>
        <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="animate-spin" />} {isSubmitting ? 'Signing in…' : 'Sign in'}
        </Button>
      </form>
      <p className="mt-6 text-center text-muted-foreground">
        {admin ? (
          <Link to="/login" className="font-medium text-brand">Go to student login</Link>
        ) : (
          <>New here? <Link to="/register" className="font-medium text-brand">Create an account</Link> · <Link to="/admin/login" className="font-medium text-brand">Admin login</Link></>
        )}
      </p>
    </>
  );
}

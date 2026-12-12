import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Field from '@/components/common/Field';
import PageHeader from '@/components/common/PageHeader';
import { Alert } from '@/components/common/States';
import PasswordInput from '@/features/authentication/PasswordInput';
import { profileSchema } from '@/features/authentication/schemas';
import { useAuth } from '@/context/AuthContext';
import { formatDate } from '@/utils/format';

/** Used by both students and administrators. */
export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const [message, setMessage] = useState(null);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: user.name, currentPassword: '', newPassword: '' },
  });

  const onSubmit = async (values) => {
    setMessage(null);
    try {
      const updated = await updateProfile(values);
      reset({ name: updated.name, currentPassword: '', newPassword: '' });
      setMessage({ type: 'success', text: 'Profile saved.' });
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    }
  };

  return (
    <div className="max-w-xl">
      <PageHeader title="Profile settings" description={`${user.email} · Member since ${formatDate(user.created_at)}`} />
      <Card>
        <CardHeader><CardTitle>Account</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
            {message && <Alert type={message.type}>{message.text}</Alert>}
            <Field id="name" label="Full name" error={errors.name?.message}>
              <Input id="name" {...register('name')} />
            </Field>
            <Field id="currentPassword" label="Current password" error={errors.currentPassword?.message} hint="Needed only when changing your password.">
              <PasswordInput id="currentPassword" autoComplete="current-password" {...register('currentPassword')} />
            </Field>
            <Field id="newPassword" label="New password" optional error={errors.newPassword?.message}>
              <PasswordInput id="newPassword" autoComplete="new-password" {...register('newPassword')} />
            </Field>
            <Button type="submit" disabled={isSubmitting}>{isSubmitting && <Loader2 className="animate-spin" />} Save changes</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

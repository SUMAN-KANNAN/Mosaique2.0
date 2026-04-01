'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, LogIn } from 'lucide-react';
import { login } from '@/lib/auth';

const schema = z.object({
  email:    z.string().email('Invalid email'),
  password: z.string().min(1, 'Password required'),
});
type FormData = z.infer<typeof schema>;

export default function LoginPage() {
  const router = useRouter();
  const params = useSearchParams();
  const next   = params.get('next') || '/dashboard';

  const [showPw, setShowPw] = useState(false);
  const [error,  setError]  = useState('');

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  async function onSubmit(data: FormData) {
    setError('');
    try {
      await login(data.email, data.password);
      router.push(next);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Login failed');
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-admin-bg px-4 relative">
      {/* Decorative blobs using brand colours */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full blur-3xl opacity-20" style={{ background: '#4A9FD4' }} />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full blur-3xl opacity-15" style={{ background: '#5AB86A' }} />
        <div className="absolute top-1/2 left-1/4 w-40 h-40 rounded-full blur-2xl opacity-10" style={{ background: '#F0A428' }} />
      </div>

      <div className="w-full max-w-sm relative">
        {/* Logo / Brand */}
        <div className="text-center mb-8">
          {/* Mosaic logo mark */}
          <div className="inline-grid grid-cols-2 gap-1 w-14 h-14 rounded-2xl overflow-hidden p-1.5 mb-4 shadow-card"
               style={{ background: '#FFFFFF', border: '1px solid #DDE8F5' }}>
            <div className="rounded-sm" style={{ background: '#4A9FD4' }} />
            <div className="rounded-sm" style={{ background: '#5AB86A' }} />
            <div className="rounded-sm" style={{ background: '#D85C50' }} />
            <div className="rounded-sm" style={{ background: '#F0A428' }} />
          </div>
          <h1 className="text-xl font-bold" style={{ color: '#1A2D42' }}>Mosaique Admin</h1>
          <p className="text-sm mt-1" style={{ color: '#94A8BE' }}>Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="card space-y-4">
          <div>
            <label className="text-xs uppercase tracking-wider mb-1.5 block" style={{ color: '#94A8BE' }}>Email</label>
            <input
              {...register('email')}
              type="email"
              placeholder="admin@mosaique.link"
              className="input-field"
              autoComplete="email"
            />
            {errors.email && <p className="text-admin-red text-xs mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <label className="text-xs uppercase tracking-wider mb-1.5 block" style={{ color: '#94A8BE' }}>Password</label>
            <div className="relative">
              <input
                {...register('password')}
                type={showPw ? 'text' : 'password'}
                placeholder="••••••••"
                className="input-field pr-10"
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-admin-text/30 hover:text-admin-text/60 transition-colors"
              >
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && <p className="text-admin-red text-xs mt-1">{errors.password.message}</p>}
          </div>

          {error && (
            <div className="p-3 bg-admin-red/10 border border-admin-red/20 rounded-lg text-admin-red text-sm">
              {error}
            </div>
          )}

          <button type="submit" disabled={isSubmitting} className="btn-primary w-full justify-center">
            <LogIn className="w-4 h-4" />
            {isSubmitting ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <p className="text-center text-admin-text/20 text-xs mt-6">
          Mosaique Private Limited — Internal use only
        </p>
      </div>
    </div>
  );
}

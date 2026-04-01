'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { forms } from '@/lib/api';
import { trackEvent } from '@/lib/analytics';
import { Send } from 'lucide-react';

const schema = z.object({
  name: z.string().min(2),
  organisation: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  partner_type: z.enum(['INVESTOR', 'JAPAN_AGENCY', 'UNIVERSITY', 'CORPORATE']),
  message: z.string().min(10),
});

type FormData = z.infer<typeof schema>;

const PARTNER_TYPES = [
  { value: 'INVESTOR', label: 'Investor' },
  { value: 'JAPAN_AGENCY', label: 'Japan Agency' },
  { value: 'UNIVERSITY', label: 'University / Institution' },
  { value: 'CORPORATE', label: 'Corporate Sponsor' },
];

export default function PartnerForm() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  async function onSubmit(data: FormData) {
    setSubmitting(true);
    setError('');
    try {
      await forms.submitPartner(data);
      trackEvent('FORM_SUBMIT', { form: 'partner' });
      router.push('/thank-you?type=partner');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="text-sm text-brand-muted mb-1.5 block">Full Name *</label>
          <input {...register('name')} placeholder="Your name" className="input-field" />
          {errors.name && <p className="text-red-400 text-xs mt-1">Required</p>}
        </div>
        <div>
          <label className="text-sm text-brand-muted mb-1.5 block">Organisation *</label>
          <input {...register('organisation')} placeholder="Company / Institution" className="input-field" />
          {errors.organisation && <p className="text-red-400 text-xs mt-1">Required</p>}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="text-sm text-brand-muted mb-1.5 block">Email *</label>
          <input {...register('email')} type="email" placeholder="you@org.com" className="input-field" />
          {errors.email && <p className="text-red-400 text-xs mt-1">Invalid email</p>}
        </div>
        <div>
          <label className="text-sm text-brand-muted mb-1.5 block">Phone</label>
          <input {...register('phone')} placeholder="+91 or +81" className="input-field" />
        </div>
      </div>

      <div>
        <label className="text-sm text-brand-muted mb-1.5 block">Partnership Type *</label>
        <select {...register('partner_type')} className="input-field">
          <option value="">Select type</option>
          {PARTNER_TYPES.map(({ value, label }) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
        {errors.partner_type && <p className="text-red-400 text-xs mt-1">Required</p>}
      </div>

      <div>
        <label className="text-sm text-brand-muted mb-1.5 block">Message *</label>
        <textarea
          {...register('message')}
          rows={4}
          placeholder="Describe your partnership interest…"
          className="input-field resize-none"
        />
        {errors.message && <p className="text-red-400 text-xs mt-1">Min 10 characters</p>}
      </div>

      {error && (
        <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
          {error}
        </div>
      )}

      <button type="submit" disabled={submitting} className="btn-primary w-full justify-center disabled:opacity-50">
        {submitting ? 'Submitting…' : 'Submit Interest'}
        <Send className="w-4 h-4" />
      </button>
    </form>
  );
}

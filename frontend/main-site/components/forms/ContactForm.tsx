'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { forms } from '@/lib/api';
import { getStoredUTM, trackEvent } from '@/lib/analytics';
import { Send } from 'lucide-react';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Enter a valid email'),
  phone: z.string().optional(),
  subject: z.enum(['GENERAL', 'COURSE', 'STAFFING', 'CONSULTING', 'PARTNERSHIP', 'OTHER']),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type FormData = z.infer<typeof schema>;

const SUBJECTS = [
  { value: 'GENERAL', label: 'General Enquiry' },
  { value: 'COURSE', label: 'Course / JLPT Training' },
  { value: 'STAFFING', label: 'IT Staffing / Japan Placement' },
  { value: 'CONSULTING', label: 'Tech Consulting' },
  { value: 'PARTNERSHIP', label: 'Partnership / Collaboration' },
  { value: 'OTHER', label: 'Other' },
];

export default function ContactForm() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  async function onSubmit(data: FormData) {
    setSubmitting(true);
    setError('');
    try {
      const utm = getStoredUTM();
      await forms.submitEnquiry({
        ...data,
        utm_source: utm.utm_source,
        utm_medium: utm.utm_medium,
        utm_campaign: utm.utm_campaign,
      });
      trackEvent('FORM_SUBMIT', { form: 'contact' });
      router.push('/thank-you?type=contact');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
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
          {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
        </div>
        <div>
          <label className="text-sm text-brand-muted mb-1.5 block">Email *</label>
          <input {...register('email')} type="email" placeholder="you@email.com" className="input-field" />
          {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="text-sm text-brand-muted mb-1.5 block">Phone</label>
          <input {...register('phone')} placeholder="+91 98765 43210" className="input-field" />
        </div>
        <div>
          <label className="text-sm text-brand-muted mb-1.5 block">Subject *</label>
          <select {...register('subject')} className="input-field">
            <option value="">Select a subject</option>
            {SUBJECTS.map(({ value, label }) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
          {errors.subject && <p className="text-red-400 text-xs mt-1">{errors.subject.message}</p>}
        </div>
      </div>

      <div>
        <label className="text-sm text-brand-muted mb-1.5 block">Message *</label>
        <textarea
          {...register('message')}
          rows={5}
          placeholder="Tell us how we can help…"
          className="input-field resize-none"
        />
        {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>}
      </div>

      {error && (
        <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="btn-primary w-full justify-center disabled:opacity-50"
      >
        {submitting ? 'Sending…' : 'Send Message'}
        <Send className="w-4 h-4" />
      </button>

      <p className="text-brand-subtle text-xs text-center">
        We respond within 4–8 business hours.
      </p>
    </form>
  );
}

'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight } from 'lucide-react';
import { whatsappUrl } from '@/lib/utils';

const schema = z.object({
  full_name: z.string().min(2),
  email:     z.string().email(),
  phone:     z.string().min(10),
  subject:   z.string().min(1, 'Select a subject'),
  message:   z.string().min(10),
});

type FormData = z.infer<typeof schema>;

const SUBJECTS = [
  'Course Enquiry', 'Enrollment Help', 'SSW Visa Questions',
  'Batch Schedule', 'Pricing', 'Other',
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const { register, handleSubmit, watch, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const msg = watch('message', '');

  async function onSubmit(data: FormData) {
    setSubmitting(true);
    setError('');
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
      const res = await fetch(`${apiBase}/api/v1/forms/enquiry/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name:    data.full_name,
          email:   data.email,
          phone:   data.phone,
          subject: 'GENERAL',
          message: `[${data.subject}] ${data.message}`,
        }),
      });
      if (!res.ok) throw new Error();
      setSubmitted(true);
    } catch {
      setError('Something went wrong. Please try WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="card text-center py-12">
        <div className="text-5xl mb-4">✅</div>
        <h3 className="text-academy-text font-bold text-xl mb-2">Message Sent!</h3>
        <p className="text-academy-muted text-sm">We&apos;ll get back to you within 4–8 business hours.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="text-sm text-academy-muted mb-1.5 block font-medium">Full Name *</label>
          <input {...register('full_name')} placeholder="Your full name" className="input-field" />
          {errors.full_name && <p className="text-red-500 text-xs mt-1">Required</p>}
        </div>
        <div>
          <label className="text-sm text-academy-muted mb-1.5 block font-medium">Email Address *</label>
          <input {...register('email')} type="email" placeholder="your@email.com" className="input-field" />
          {errors.email && <p className="text-red-500 text-xs mt-1">Invalid email</p>}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="text-sm text-academy-muted mb-1.5 block font-medium">Phone Number *</label>
          <input {...register('phone')} placeholder="+91 98765 43210" className="input-field" />
          {errors.phone && <p className="text-red-500 text-xs mt-1">Required</p>}
        </div>
        <div>
          <label className="text-sm text-academy-muted mb-1.5 block font-medium">Subject *</label>
          <select {...register('subject')} className="input-field">
            <option value="">Select your topic</option>
            {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          {errors.subject && <p className="text-red-500 text-xs mt-1">Required</p>}
        </div>
      </div>

      <div>
        <label className="text-sm text-academy-muted mb-1.5 block font-medium">Message *</label>
        <textarea {...register('message')} rows={5} placeholder="Type your message here..." className="input-field resize-none" />
        {errors.message && <p className="text-red-500 text-xs mt-1">Min 10 characters</p>}
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">{error}</div>
      )}

      <div className="flex flex-wrap gap-4">
        <button type="submit" disabled={submitting} className="btn-teal flex-1 justify-center disabled:opacity-50">
          {submitting ? 'Sending…' : 'Send Message'}
          <ArrowRight className="w-4 h-4" />
        </button>
        <a
          href={whatsappUrl('919876543210', `Hi! I have a question: ${msg || 'I want to know more about Mosaique Academy.'}`)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline-teal flex-1 justify-center"
        >
          Chat on WhatsApp
        </a>
      </div>
    </form>
  );
}

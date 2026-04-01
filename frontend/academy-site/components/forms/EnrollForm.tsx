'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight } from 'lucide-react';
import { whatsappUrl } from '@/lib/utils';
import { ALL_COURSES } from '@/lib/courses';

const schema = z.object({
  full_name:   z.string().min(2, 'Name required'),
  email:       z.string().email('Invalid email'),
  phone:       z.string().min(10, 'Phone required'),
  course_slug: z.string().min(1, 'Select a course'),
  batch:       z.enum(['WEEKDAY_MORNING', 'WEEKDAY_EVENING', 'WEEKEND']),
});

type FormData = z.infer<typeof schema>;

const BATCH_OPTIONS = [
  { value: 'WEEKDAY_MORNING', label: 'Weekday Morning' },
  { value: 'WEEKDAY_EVENING', label: 'Weekday Evening' },
  { value: 'WEEKEND',         label: 'Weekend Batch' },
];

export default function EnrollForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const { register, handleSubmit, watch, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { batch: 'WEEKDAY_EVENING' },
  });

  const selectedCourse = watch('course_slug');
  const courseObj = ALL_COURSES.find((c) => c.slug === selectedCourse);

  async function onSubmit(data: FormData) {
    setSubmitting(true);
    setError('');
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
      const res = await fetch(`${apiBase}/api/v1/forms/enrollment/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: data.full_name,
          email:     data.email,
          phone:     data.phone,
          message:   `Course: ${courseObj?.title || data.course_slug} | Batch: ${data.batch}`,
        }),
      });
      if (!res.ok) throw new Error('Submission failed');
      setSubmitted(true);
    } catch {
      setError('Something went wrong. Please try WhatsApp below.');
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="card text-center py-12">
        <div className="text-5xl mb-4">🎉</div>
        <h3 className="text-academy-text font-bold text-xl mb-2">Enrollment Received!</h3>
        <p className="text-academy-muted text-sm">
          We&apos;ll contact you within 4–8 hours to confirm your seat.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card space-y-5">
      {/* Full Name */}
      <div>
        <label className="text-sm text-academy-muted mb-1.5 block font-medium">Full Name *</label>
        <input {...register('full_name')} placeholder="Your full name" className="input-field" />
        {errors.full_name && <p className="text-red-500 text-xs mt-1">{errors.full_name.message}</p>}
      </div>

      {/* Email + Phone */}
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="text-sm text-academy-muted mb-1.5 block font-medium">Email Address *</label>
          <input {...register('email')} type="email" placeholder="your@email.com" className="input-field" />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>
        <div>
          <label className="text-sm text-academy-muted mb-1.5 block font-medium">Phone Number *</label>
          <input {...register('phone')} placeholder="+91 98765 43210" className="input-field" />
          {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
        </div>
      </div>

      {/* Course */}
      <div>
        <label className="text-sm text-academy-muted mb-1.5 block font-medium">Select Course *</label>
        <select {...register('course_slug')} className="input-field">
          <option value="">Japanese N5 / N4 / N3 / Technical Skills / SSW Prep</option>
          <optgroup label="Japanese Language">
            {ALL_COURSES.filter((c) => c.track === 'japanese').map((c) => (
              <option key={c.slug} value={c.slug}>{c.title} — {c.subtitle}</option>
            ))}
          </optgroup>
          <optgroup label="Technical Courses">
            {ALL_COURSES.filter((c) => c.track === 'technical').map((c) => (
              <option key={c.slug} value={c.slug}>{c.title} — {c.duration}</option>
            ))}
          </optgroup>
        </select>
        {errors.course_slug && <p className="text-red-500 text-xs mt-1">{errors.course_slug.message}</p>}
      </div>

      {/* Batch */}
      <div>
        <label className="text-sm text-academy-muted mb-3 block font-medium">Preferred Batch *</label>
        <div className="flex flex-wrap gap-3">
          {BATCH_OPTIONS.map(({ value, label }) => {
            const id = `batch-${value}`;
            return (
              <label key={value} htmlFor={id} className="flex items-center gap-2 cursor-pointer">
                <input
                  {...register('batch')}
                  type="radio"
                  id={id}
                  value={value}
                  className="w-4 h-4 accent-academy-blue"
                />
                <span className="text-academy-muted text-sm">{label}</span>
              </label>
            );
          })}
        </div>
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">{error}</div>
      )}

      {/* Submit buttons */}
      <div className="flex flex-wrap gap-4 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="btn-teal flex-1 justify-center disabled:opacity-50"
        >
          {submitting ? 'Submitting…' : 'Submit Enrollment'}
          <ArrowRight className="w-4 h-4" />
        </button>
        <a
          href={whatsappUrl('919876543210', `Hi! I want to enroll in ${courseObj?.title || 'a course'} at Mosaique Academy.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline-teal flex-1 justify-center"
        >
          Chat on WhatsApp
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </form>
  );
}

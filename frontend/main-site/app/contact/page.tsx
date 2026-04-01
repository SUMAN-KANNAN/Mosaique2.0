import type { Metadata } from 'next';
import AnimateIn from '@/components/ui/AnimateIn';
import PageBackground from '@/components/ui/PageBackground';
import ContactForm from '@/components/forms/ContactForm';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Mosaique for language training, IT staffing, tech consulting, or partnership enquiries.',
};

const CONTACT_DETAILS = [
  { icon: Mail, label: 'Email', value: 'hello@mosaique.link', href: 'mailto:hello@mosaique.link' },
  { icon: Phone, label: 'Phone', value: '+91 99999 99999', href: 'tel:+919999999999' },
  { icon: MapPin, label: 'Office', value: 'Coimbatore, Tamil Nadu, India 641001', href: null },
  { icon: Clock, label: 'Hours', value: 'Mon–Fri, 9 AM – 6 PM IST', href: null },
];

export default function ContactPage() {
  return (
    <div className="pt-16">
      <section className="py-24 bg-brand-bg relative overflow-hidden">
        <PageBackground variant="hero" />
        <div className="container-site relative z-10">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Left */}
            <AnimateIn direction="left">
              <div>
                <span className="tag">Contact Us</span>
                <h1 className="section-heading mt-4">
                  Let&apos;s Start a Conversation
                </h1>
                <p className="text-brand-muted mt-4 leading-relaxed">
                  Whether you&apos;re looking to learn Japanese, land a job in Japan, hire Japan-ready talent,
                  or build a digital solution — our team is ready to help.
                </p>

                <div className="mt-10 space-y-4">
                  {CONTACT_DETAILS.map(({ icon: Icon, label, value, href }) => (
                    <div key={label} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-brand-red/10 border border-brand-red/20 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-brand-red" />
                      </div>
                      <div>
                        <p className="text-brand-subtle text-xs font-semibold uppercase tracking-wide">{label}</p>
                        {href ? (
                          <a href={href} className="text-brand-text hover:text-brand-red transition-colors">
                            {value}
                          </a>
                        ) : (
                          <p className="text-brand-text">{value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Response time note */}
                <div className="mt-8 p-4 bg-brand-red/5 border border-brand-red/10 rounded-xl">
                  <p className="text-brand-muted text-sm">
                    <span className="text-brand-red font-semibold">Fast Response: </span>
                    We typically respond to all enquiries within 4–8 business hours.
                  </p>
                </div>
              </div>
            </AnimateIn>

            {/* Form */}
            <AnimateIn direction="right" delay={0.15}>
              <ContactForm />
            </AnimateIn>
          </div>
        </div>
      </section>
    </div>
  );
}

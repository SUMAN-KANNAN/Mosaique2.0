import type { Metadata } from 'next';
import AnimateIn from '@/components/ui/AnimateIn';
import ContactForm from '@/components/forms/ContactForm';
import { MapPin, Mail, Phone, Globe, Clock, Linkedin, Instagram, Youtube } from 'lucide-react';
import { whatsappUrl } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Mosaique Academy — ask about courses, batches, enrollment, or SSW visa guidance.',
};

export default function ContactPage() {
  return (
    <div>
      <section className="py-14 section-tinted border-b border-academy-border text-center">
        <AnimateIn>
          <span className="section-tag">CONTACT</span>
          <h1 className="section-heading mt-2">Get In Touch</h1>
          <p className="text-academy-muted mt-3">Have a question about our courses or want to enrol? We&apos;re here to help.</p>
        </AnimateIn>
      </section>

      <div className="container-site py-14">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Form */}
          <div className="lg:col-span-3">
            <AnimateIn direction="left">
              <ContactForm />
            </AnimateIn>
          </div>

          {/* Info sidebar */}
          <div className="lg:col-span-2">
            <AnimateIn direction="right" delay={0.15}>
              <div className="card">
                <h2 className="text-academy-text font-bold text-lg mb-6">Contact Information</h2>

                <div className="space-y-5">
                  {[
                    { icon: MapPin, label: 'ADDRESS', value: '1st Floor, 116/6, 11th Cross Rd\nMalleshwaram, Bengaluru 560 003', color: '#4B9FE0', href: null },
                    { icon: Mail,   label: 'EMAIL',   value: 'suman@mosaique.link',    color: '#52B86C', href: 'mailto:suman@mosaique.link' },
                    { icon: Phone,  label: 'PHONE',   value: '+91 98765 43210',         color: '#F0A835', href: 'tel:+919876543210' },
                    { icon: Globe,  label: 'DOMAIN',  value: 'academy.mosaique.link',   color: '#E86848', href: null },
                  ].map(({ icon: Icon, label, value, color, href }) => (
                    <div key={label} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: color + '18' }}>
                        <Icon className="w-4 h-4" style={{ color }} />
                      </div>
                      <div>
                        <p className="text-xs font-bold tracking-widest uppercase mb-0.5" style={{ color }}>{label}</p>
                        {href ? (
                          <a href={href} className="text-academy-muted hover:text-academy-blue transition-colors text-sm">{value}</a>
                        ) : (
                          <p className="text-academy-muted text-sm whitespace-pre-line">{value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Working hours */}
                <div className="mt-6 p-4 border border-academy-border rounded-xl bg-academy-section">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className="w-4 h-4 text-academy-blue" />
                    <span className="text-academy-text font-semibold text-sm">Working Hours</span>
                  </div>
                  <p className="text-academy-muted text-sm">Monday – Saturday &nbsp; 10:00 AM – 6:00 PM</p>
                </div>

                {/* Social buttons */}
                <div className="grid grid-cols-2 gap-2 mt-4">
                  {[
                    { label: 'LinkedIn',  href: 'https://linkedin.com/company/mosaique-link', color: '#0A66C2', icon: Linkedin },
                    { label: 'Instagram', href: 'https://instagram.com/mosaique.link',        color: '#E4405F', icon: Instagram },
                    { label: 'YouTube',   href: 'https://youtube.com/@mosaique',              color: '#FF0000', icon: Youtube },
                    { label: 'WhatsApp',  href: whatsappUrl('919876543210'),                  color: '#25D366', icon: Phone },
                  ].map(({ label, href, color, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 py-2.5 rounded-lg border border-academy-border text-sm font-semibold hover:bg-academy-section hover:border-academy-blue/20 transition-all"
                      style={{ color }}
                    >
                      <Icon className="w-4 h-4" />
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            </AnimateIn>
          </div>
        </div>
      </div>
    </div>
  );
}

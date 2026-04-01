import AnimateIn from '@/components/ui/AnimateIn';
import Link from 'next/link';
import { ArrowRight, Mail } from 'lucide-react';

export default function ContactCTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-brand-red">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-red via-brand-red to-brand-red-dark opacity-90" />
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <div className="container-site relative z-10 text-center">
        <AnimateIn>
          <span className="inline-block text-xs font-bold tracking-widest uppercase text-white/60 border border-white/20 px-3 py-1 rounded-full mb-6">
            Let&apos;s Work Together
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white leading-tight text-balance">
            Ready to Start Your <br />
            Japan Journey?
          </h2>
          <p className="mt-6 text-white/70 text-lg max-w-xl mx-auto">
            Whether you&apos;re a student aiming for JLPT, a professional seeking a Japan career,
            or a business looking for Japan-ready talent — we&apos;re here.
          </p>

          <div className="mt-10 flex flex-wrap gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-brand-red font-bold px-8 py-4 rounded-lg hover:bg-white/90 transition-colors text-base"
            >
              Get Started Today
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="mailto:hello@mosaique.link"
              className="inline-flex items-center gap-2 border-2 border-white/30 text-white font-semibold px-8 py-4 rounded-lg hover:border-white/60 transition-colors text-base"
            >
              <Mail className="w-4 h-4" />
              Email Us Directly
            </a>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}

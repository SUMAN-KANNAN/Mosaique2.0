import Link from 'next/link';
import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram, Youtube } from 'lucide-react';

const FOOTER_LINKS = {
  Company: [
    { label: 'Our Story', href: '/#story' },
    { label: 'Meet the Team', href: '/#team' },
    { label: 'Achievements', href: '/achievements' },
    { label: 'Careers', href: '/career' },
  ],
  Services: [
    { label: 'Language Training', href: '/services#language' },
    { label: 'IT Staffing', href: '/services#staffing' },
    { label: 'Tech Consulting', href: '/services#consulting' },
    { label: 'Digital Solutions', href: '/services#digital' },
  ],
  Resources: [
    { label: 'Blog', href: '/blog' },
    { label: 'R&D Projects', href: '/rnd' },
    { label: 'Partner With Us', href: '/partner' },
    { label: 'Contact', href: '/contact' },
  ],
  Academy: [
    { label: 'JLPT N5–N1 Courses', href: 'https://nihon-go.academy', external: true },
    { label: 'SSW Visa Support', href: 'https://nihon-go.academy/ssw', external: true },
    { label: 'Business Japanese', href: 'https://nihon-go.academy/business', external: true },
  ],
};

const SOCIAL_LINKS = [
  { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com/company/mosaique-link' },
  { icon: Twitter, label: 'Twitter', href: 'https://twitter.com/mosaique_link' },
  { icon: Instagram, label: 'Instagram', href: 'https://instagram.com/mosaique.link' },
  { icon: Youtube, label: 'YouTube', href: 'https://youtube.com/@mosaique' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark border-t border-white/10">
      <div className="container-site py-16">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <span className="text-2xl font-display font-bold">
                <span className="mosaic-gradient-text">Mosaique</span>
                <span className="text-brand-coral">.</span>
              </span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Bridging India and Japan through language mastery, skilled talent pipelines, and
              cutting-edge tech solutions.
            </p>
            <div className="flex flex-col gap-2 text-sm text-white/50">
              <a
                href="mailto:hello@mosaique.link"
                className="flex items-center gap-2 hover:text-brand-red transition-colors"
              >
                <Mail className="w-4 h-4 shrink-0" />
                hello@mosaique.link
              </a>
              <a
                href="tel:+919999999999"
                className="flex items-center gap-2 hover:text-brand-red transition-colors"
              >
                <Phone className="w-4 h-4 shrink-0" />
                +91 99999 99999
              </a>
              <span className="flex items-start gap-2">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                Coimbatore, Tamil Nadu, India
              </span>
            </div>

            {/* Social */}
            <div className="flex gap-3 mt-6">
              {SOCIAL_LINKS.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-brand-red/20 hover:text-brand-red
                             flex items-center justify-center text-white/50 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).map(([section, links]) => (
            <div key={section}>
              <h3 className="text-white font-semibold text-sm tracking-widest uppercase mb-4">
                {section}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {links.map(({ label, href, ...rest }) => { const external = 'external' in rest ? rest.external : false; return (
                  <li key={label}>
                    {external ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-white/50 hover:text-white transition-colors"
                      >
                        {label}
                      </a>
                    ) : (
                      <Link
                        href={href}
                        className="text-sm text-white/50 hover:text-white transition-colors"
                      >
                        {label}
                      </Link>
                    )}
                  </li>
                ); })}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">
            © {year} Mosaique Private Limited. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-white/30">
            <Link href="/privacy" className="hover:text-white/60 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white/60 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

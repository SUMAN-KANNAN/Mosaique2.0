import Link from 'next/link';

const COURSE_LINKS = [
  { label: 'Japanese N5 (Beginner)',    href: '/courses/japanese-n5' },
  { label: 'Japanese N4 (Elementary)',  href: '/courses/japanese-n4' },
  { label: 'Japanese N3 (Pre-Advanced)',href: '/courses/japanese-n3' },
  { label: 'Technical Domain Skills',   href: '/courses' },
  { label: 'SSW Visa Preparation',      href: '/courses/japanese-n3' },
  { label: 'Japan Business Etiquette',  href: '/courses/business-japanese' },
];

const QUICK_LINKS = [
  { label: 'Home',          href: '/' },
  { label: 'All Courses',   href: '/courses' },
  { label: 'About Academy', href: '/about' },
  { label: 'Our Trainers',  href: '/trainers' },
  { label: 'Internship',    href: '/internship' },
  { label: 'Enroll Now',    href: '/enroll' },
  { label: 'Journal',       href: '/articles' },
  { label: 'Contact',       href: '/contact' },
];

const SOCIAL = [
  { label: 'LinkedIn',  href: 'https://linkedin.com/company/mosaique-link', color: '#0A66C2' },
  { label: 'Instagram', href: 'https://instagram.com/mosaique.link',        color: '#E4405F' },
  { label: 'YouTube',   href: 'https://youtube.com/@mosaique',              color: '#FF0000' },
  { label: 'WhatsApp',  href: 'https://wa.me/919876543210',                 color: '#25D366' },
];

// Logo-color top-border segments
const COLOR_DOTS = ['#4B9FE0', '#52B86C', '#F0A835', '#E86848'];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      {/* Top 4-color bar */}
      <div className="h-1 flex">
        {COLOR_DOTS.map((c) => (
          <div key={c} className="flex-1" style={{ backgroundColor: c }} />
        ))}
      </div>

      <div className="container-site py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <Link href="/" className="flex flex-col leading-none mb-4 w-fit group">
              <span className="text-xl font-display font-black text-white tracking-tight group-hover:text-academy-blue transition-colors">
                MOSAIQUE
              </span>
              <span className="text-xs font-bold tracking-[0.3em] text-academy-blue uppercase">
                ACADEMY
              </span>
            </Link>
            <p className="text-xs text-white/40 leading-relaxed mb-1">academy.mosaique.link</p>
            <p className="text-sm text-white/50 leading-relaxed">
              A training initiative by<br />
              <span className="text-white/70">Mosaique Private Limited, Bengaluru</span>
            </p>

            <div className="grid grid-cols-2 gap-2 mt-5">
              {SOCIAL.map(({ label, href, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center py-2 rounded-lg border border-white/10 text-sm font-semibold hover:bg-white/8 hover:border-white/20 transition-all"
                  style={{ color }}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Courses */}
          <div>
            <h3 className="text-academy-blue text-xs font-bold tracking-widest uppercase mb-4 pb-2 border-b border-academy-blue/20">
              Courses
            </h3>
            <ul className="space-y-2.5">
              {COURSE_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="text-sm text-white/50 hover:text-academy-blue transition-colors flex items-center gap-1.5">
                    <span className="text-academy-blue/50">›</span> {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-academy-blue text-xs font-bold tracking-widest uppercase mb-4 pb-2 border-b border-academy-blue/20">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="text-sm text-white/50 hover:text-academy-blue transition-colors flex items-center gap-1.5">
                    <span className="text-academy-blue/50">›</span> {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-academy-blue text-xs font-bold tracking-widest uppercase mb-4 pb-2 border-b border-academy-blue/20">
              Contact
            </h3>
            <div className="space-y-4 text-sm">
              <div>
                <p className="text-white/30 text-xs uppercase tracking-widest mb-1">Address</p>
                <p className="text-white/60 leading-relaxed">1st Floor, 116/6, 11th Cross Rd,<br />Malleshwaram 560003</p>
              </div>
              <div>
                <p className="text-white/30 text-xs uppercase tracking-widest mb-1">Email</p>
                <a href="mailto:suman@mosaique.link" className="text-academy-blue hover:underline">
                  suman@mosaique.link
                </a>
              </div>
              <div>
                <p className="text-white/30 text-xs uppercase tracking-widest mb-1">Domain</p>
                <p className="text-white/60">academy.mosaique.link</p>
              </div>

              {/* Color accent bar */}
              <div className="flex gap-1 mt-4">
                {COLOR_DOTS.map((c) => (
                  <div key={c} className="h-1 flex-1 rounded-full" style={{ backgroundColor: c }} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/30">
          <p>© 2026 Mosaique Academy · A unit of Mosaique Private Limited, Bengaluru</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-white/60 transition-colors">Privacy</Link>
            <Link href="/terms"   className="hover:text-white/60 transition-colors">Terms</Link>
            <Link href="/refund"  className="hover:text-white/60 transition-colors">Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

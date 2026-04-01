import Link from 'next/link';
import { Clock, Phone } from 'lucide-react';

export default function TopBar() {
  return (
    <div className="bg-academy-section border-b border-academy-border hidden md:block">
      <div className="container-site flex items-center justify-between h-9 text-xs text-academy-muted">
        {/* Left */}
        <div className="flex items-center gap-5">
          <span className="flex items-center gap-1.5">
            <Clock className="w-3 h-3 text-academy-blue" />
            Mon – Sat &nbsp;10:00 AM – 6:00 PM
          </span>
          <a href="tel:+919876543210" className="flex items-center gap-1.5 hover:text-academy-blue transition-colors">
            <Phone className="w-3 h-3 text-academy-blue" />
            +91 98765 43210
          </a>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          {/* Social icons */}
          {[
            { label: 'in', href: 'https://linkedin.com/company/mosaique-link', color: '#0A66C2' },
            { label: 'ig', href: 'https://instagram.com/mosaique.link',        color: '#E4405F' },
            { label: 'yt', href: 'https://youtube.com/@mosaique',              color: '#FF0000' },
            { label: 'G',  href: 'https://google.com',                         color: '#4285F4' },
          ].map(({ label, href, color }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold bg-white border border-academy-border hover:border-academy-blue hover:scale-110 transition-all"
              style={{ color }}
            >
              {label}
            </a>
          ))}

          {/* Lang toggle */}
          <div className="flex ml-2 border border-academy-border rounded-lg overflow-hidden">
            <button className="px-2 py-0.5 bg-academy-blue text-white text-[10px] font-bold">EN</button>
            <button className="px-2 py-0.5 text-academy-muted text-[10px] hover:text-academy-blue transition-colors">JP</button>
          </div>
        </div>
      </div>
    </div>
  );
}

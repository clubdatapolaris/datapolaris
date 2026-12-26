import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import { Mail, Instagram, Facebook, MapPin, Phone, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Our Team', path: '/team' },
    { name: 'Events', path: '/events' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Alumni Success', path: '/alumni-success' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <footer className="relative bg-black/40 border-t border-white/[0.06] pt-16 pb-0 overflow-hidden">
      {/* Subtle faint grid — no solid backgrounds that block the page */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(100,210,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(100,210,255,1) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          pointerEvents: 'none',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

          {/* ── Logo & tagline ─────────────────────────────────────────── */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo />
            <p className="mt-5 text-white/45 text-sm leading-relaxed max-w-xs">
              A community dedicated to Data Science, Machine Learning, AI and
              innovation at R.C. Patel Institute of Technology, Shirpur.
            </p>

            {/* Social icons */}
            <div className="flex mt-7 gap-4">
              <a
                href="https://www.instagram.com/data_polaris?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-red-400 hover:border-red-400/30 transition-all duration-300"
              >
                <Instagram size={15} />
              </a>
              <a
                href="https://www.linkedin.com/company/club-data-polaris"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-club-accent hover:border-club-accent/30 transition-all duration-300"
              >
                <Linkedin size={15} />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-club-accent hover:border-club-accent/30 transition-all duration-300"
              >
                <Facebook size={15} />
              </a>
            </div>
          </div>

          {/* ── Quick Links ────────────────────────────────────────────── */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-white/50 mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-white/45 hover:text-orange-400 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Contact Info ───────────────────────────────────────────── */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-white/50 mb-6">
              Contact Info
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={14} className="text-club-accent mt-0.5 flex-shrink-0" />
                <span className="text-sm text-white/45 leading-relaxed">
                  R. C. Patel Institute of Technology,<br />
                  Near Nimzari Naka, Shahada Road,<br />
                  Shirpur, Maharashtra – 425405
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={14} className="text-club-accent flex-shrink-0" />
                <a
                  href="tel:+917559166455"
                  className="text-sm text-white/45 hover:text-white transition-colors duration-200"
                >
                  +91 7559166455
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={14} className="text-club-accent flex-shrink-0" />
                <a
                  href="mailto:datapolaris.cse.rcpit@gmail.com"
                  className="text-sm text-white/45 hover:text-white transition-colors duration-200 break-all"
                >
                  datapolaris.cse.rcpit@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* ── Newsletter ─────────────────────────────────────────────── */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-white/50 mb-6">
              Newsletter
            </h3>
            <p className="text-sm text-white/40 mb-5 leading-relaxed">
              Stay updated with our latest news and events.
            </p>
            <form className="space-y-3">
              <input
                type="email"
                placeholder="Your email"
                className="w-full px-4 py-2.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-white text-sm placeholder:text-white/25 focus:outline-none focus:ring-1 focus:ring-club-accent focus:border-club-accent/40 transition-all duration-200"
              />
              <button
                type="submit"
                className="w-full px-4 py-2.5 rounded-lg bg-club-accent hover:bg-club-accent/85 text-club-dark text-sm font-semibold transition-colors duration-200"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* ── Bottom bar ────────────────────────────────────────────────── */}
        <div className="mt-16 pt-6 pb-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/25">
            © {new Date().getFullYear()} Data Polaris. All rights reserved.
          </p>
          <p className="text-xs text-white/25 flex items-center gap-1.5">
            Developed with{' '}
            <span className="text-red-400/70">✨</span>{' '}
            by{' '}
            <a
              href="https://www.instagram.com/data_polaris/?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw%3D%3D#"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white/40 hover:text-white transition-colors duration-200"
            >
              Data Polaris Dev Team
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

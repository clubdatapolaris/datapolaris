import React from 'react';
import { Instagram, Youtube, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#061619]/60 backdrop-blur-sm border-t border-white/[0.06] pt-5 pb-3 overflow-hidden">
      {/* Subtle cyan hairline glow along top edge */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-club-accent/30 to-transparent pointer-events-none"
      />

      {/* Subtle faint grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(100,210,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(100,210,255,1) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8">
        {/* ── Minimal copyright & socials strip ──────────────────────── */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-3 sm:pb-4">
          <p className="text-xs text-white/75">
            © {new Date().getFullYear()} Data Polaris. All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            <a
              href="https://www.instagram.com/data_polaris?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center text-white/80 hover:text-red-400 hover:border-red-400/50 hover:bg-white/[0.06] transition-all duration-300"
            >
              <Instagram size={15} />
            </a>
            <a
              href="https://www.linkedin.com/company/club-data-polaris"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center text-white/80 hover:text-club-accent hover:border-club-accent/50 hover:bg-white/[0.06] transition-all duration-300"
            >
              <Linkedin size={15} />
            </a>
            <a
              href="https://www.youtube.com/@DataPolaris"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center text-white/80 hover:text-red-500 hover:border-red-500/50 hover:bg-white/[0.06] transition-all duration-300"
            >
              <Youtube size={15} />
            </a>
          </div>
        </div>

        {/* ── Full unclipped faded wordmark ──────────────────────────── */}
        <div
          aria-hidden="true"
          className="w-full flex justify-center select-none pointer-events-none"
        >
          <span className="font-display font-black uppercase tracking-[0.02em] whitespace-nowrap leading-[0.95] text-[clamp(1.55rem,7.2vw,6.2rem)] bg-gradient-to-b from-white/[0.18] via-[#19BFEF]/[0.08] to-white/[0.02] bg-clip-text text-transparent">
            Club Data Polaris
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import React, { useState, useEffect, useRef } from 'react';
import { Download, Command, ArrowRight } from 'lucide-react';
import { ProfileData, RESUME_PDF_URL, RESUME_PDF_FILENAME } from '../data/portfolioData';

interface NavbarProps {
  profile: ProfileData;
  onOpenCommandPalette: () => void;
  onOpenContact: () => void;
}

const NAV_ITEMS = [
  { label: 'Work', href: '#work' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Track Record', href: '#experience' },
  { label: 'Contact', href: '#contact' }
];

export const Navbar: React.FC<NavbarProps> = ({
  profile,
  onOpenCommandPalette,
  onOpenContact
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [overDark, setOverDark] = useState(false);
  const [linkOffsets, setLinkOffsets] = useState<Record<number, { x: number; y: number }>>({});
  const [ctaHover, setCtaHover] = useState({ x: 0, y: 0, hovered: false });

  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const ctaRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);

      // Detect if top floating pill or mobile CTA overlaps the dark section (#experience / #contact)
      const darkEl = document.getElementById('experience');
      if (darkEl) {
        const rect = darkEl.getBoundingClientRect();
        setOverDark(rect.top < 110 && rect.bottom > 40);
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenCommandPalette();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onOpenCommandPalette]);

  const handleLinkMove = (idx: number, e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = linkRefs.current[idx];
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.28;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.28;
    setLinkOffsets((prev) => ({ ...prev, [idx]: { x: dx, y: dy } }));
  };

  const handleLinkLeave = (idx: number) => {
    setLinkOffsets((prev) => ({ ...prev, [idx]: { x: 0, y: 0 } }));
  };

  const handleCtaMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = ctaRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
    setCtaHover({ x: dx, y: dy, hovered: true });
  };

  const handleCtaLeave = () => {
    setCtaHover({ x: 0, y: 0, hovered: false });
  };

  return (
    <>
      {/* Fixed Top-Left Circular Portrait Badge */}
      <a
        href="#top"
        aria-label="Scroll to top"
        className="avatar-fixed hidden md:block"
      >
        <img src={profile.avatarUrl} alt={profile.name} />
      </a>

      {/* Fixed Top-Right Quick Actions (⌘K + Resume) */}
      <div className="fixed top-8 right-8 z-90 hidden md:flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenCommandPalette}
          aria-label="Open quick navigation"
          className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-full border text-xs font-mono transition-colors cursor-pointer ${
            overDark
              ? 'border-[#eff2fb]/25 bg-[#101219]/80 text-[#eff2fb] hover:bg-[#eff2fb] hover:text-[#101219]'
              : 'border-[var(--line-solid)] bg-white/80 backdrop-blur-md text-[var(--fg)] hover:bg-[var(--fg)] hover:text-[var(--bg)]'
          }`}
        >
          <Command className="w-3 h-3" />
          <span>K</span>
        </button>

        <a
          href={RESUME_PDF_URL}
          download={RESUME_PDF_FILENAME}
          className={`inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full border text-xs font-medium transition-colors ${
            overDark
              ? 'border-[#eff2fb]/25 bg-[#101219]/80 text-[#eff2fb] hover:bg-[#eff2fb] hover:text-[#101219]'
              : 'border-[var(--line-solid)] bg-white/80 backdrop-blur-md text-[var(--fg)] hover:bg-[var(--fg)] hover:text-[var(--bg)]'
          }`}
        >
          <Download className="w-3.5 h-3.5" />
          <span className="underline underline-offset-3">Resume</span>
        </a>
      </div>

      {/* Fixed Bottom-Left Rotating Location Stamp */}
      <div
        aria-hidden="true"
        className="location-badge hidden lg:flex"
      >
        <span className="leading-tight">
          INDIA ·<br />
          ENGINEER
        </span>
      </div>

      {/* Morphing Top-Center Floating Nav Pill (Desktop) */}
      <nav
        ref={scrolled ? (el) => { ctaRef.current = el; } : undefined}
        aria-label="Primary"
        onMouseMove={scrolled ? handleCtaMove : undefined}
        onMouseLeave={scrolled ? handleCtaLeave : undefined}
        className={`nav-pill ${scrolled ? 'nav-pill--cta' : ''} ${
          scrolled && overDark ? 'nav-pill--cta--light' : ''
        }`}
        style={{
          transform: scrolled
            ? `translateX(calc(-50% + ${ctaHover.x}px)) translateY(${ctaHover.y}px) scale(${
                ctaHover.hovered ? 1.08 : 1
              })`
            : 'translateX(-50%)'
        }}
      >
        {scrolled ? (
          <button
            type="button"
            onClick={onOpenContact}
            className="flex items-center justify-center gap-2.5 w-full py-2 pr-5 pl-2 rounded-full cursor-pointer font-medium"
          >
            <img
              src={profile.avatarUrl}
              alt={profile.shortName}
              className="w-8 h-8 rounded-full object-cover shrink-0"
            />
            <span>Let&apos;s work together</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          NAV_ITEMS.map((item, idx) => {
            const offset = linkOffsets[idx] ?? { x: 0, y: 0 };
            return (
              <a
                key={item.href}
                ref={(el) => {
                  linkRefs.current[idx] = el;
                }}
                href={item.href}
                onMouseMove={(e) => handleLinkMove(idx, e)}
                onMouseLeave={() => handleLinkLeave(idx)}
                onClick={
                  item.href === '#contact'
                    ? (e) => {
                        e.preventDefault();
                        onOpenContact();
                      }
                    : undefined
                }
                style={{
                  transform: `translate(${offset.x}px, ${offset.y}px)`,
                  transition: 'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)'
                }}
              >
                {item.label}
              </a>
            );
          })
        )}
      </nav>

      {/* Mobile Floating Bottom Action Pill */}
      <div className="md:hidden">
        <button
          type="button"
          onClick={onOpenContact}
          className={`mobile-cta ${overDark ? 'mobile-cta--light' : ''}`}
        >
          <img
            src={profile.avatarUrl}
            alt={profile.shortName}
            className="w-9 h-9 rounded-full object-cover shrink-0"
          />
          <span className="text-sm font-medium text-[var(--bg)]">
            Let&apos;s work together →
          </span>
        </button>
      </div>
    </>
  );
};

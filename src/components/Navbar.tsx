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
  const [linkOffsets, setLinkOffsets] = useState<Record<number, { x: number; y: number }>>({});
  const [ctaHover, setCtaHover] = useState({ x: 0, y: 0, hovered: false });

  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const ctaRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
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
      {/* Mobile Top Header Bar (< 768px) */}
      <div className="md:hidden fixed top-0 inset-x-0 z-90 px-4 py-3 bg-[#0B0D13]/85 backdrop-blur-xl border-b border-[var(--line)] flex items-center justify-between gap-3">
        <a href="#top" className="flex items-center gap-2.5 min-w-0">
          <img
            src={profile.avatarUrl}
            alt={profile.name}
            className="w-8 h-8 rounded-full object-cover border border-[var(--line-solid)] shrink-0"
          />
          <span className="font-display font-medium text-sm text-[var(--fg)] truncate">
            {profile.shortName}
          </span>
        </a>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open quick navigation"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--line-solid)] bg-[#141824] text-[var(--fg)] cursor-pointer"
          >
            <Command className="w-4 h-4" />
          </button>
          <a
            href={RESUME_PDF_URL}
            download={RESUME_PDF_FILENAME}
            className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-full border border-[var(--line-solid)] bg-[#141824] text-xs font-medium text-[var(--fg)]"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Resume</span>
          </a>
        </div>
      </div>

      {/* Fixed Top-Left Circular Portrait Badge (Desktop) */}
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
          className="inline-flex items-center gap-1.5 h-9 px-3 rounded-full border border-[var(--line-solid)] bg-[#141824]/85 backdrop-blur-md text-xs font-mono text-[var(--fg)] hover:bg-[var(--fg)] hover:text-[var(--bg)] transition-colors cursor-pointer"
        >
          <Command className="w-3 h-3" />
          <span>K</span>
        </button>

        <a
          href={RESUME_PDF_URL}
          download={RESUME_PDF_FILENAME}
          className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full border border-[var(--line-solid)] bg-[#141824]/85 backdrop-blur-md text-xs font-medium text-[var(--fg)] hover:bg-[var(--fg)] hover:text-[var(--bg)] transition-colors"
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
        <span className="leading-[1.4]">
          INDIA
          <br />
          ENGINEER
        </span>
      </div>

      {/* Morphing Top-Center Floating Nav Pill (Desktop) */}
      <nav
        ref={scrolled ? (el) => { ctaRef.current = el; } : undefined}
        aria-label="Primary"
        onMouseMove={scrolled ? handleCtaMove : undefined}
        onMouseLeave={scrolled ? handleCtaLeave : undefined}
        className={`nav-pill ${scrolled ? 'nav-pill--cta' : ''}`}
        style={{
          transform: scrolled
            ? `translateX(calc(-50% + ${ctaHover.x}px)) translateY(${ctaHover.y}px) scale(${
                ctaHover.hovered ? 1.04 : 1
              })`
            : 'translateX(-50%)'
        }}
      >
        {scrolled ? (
          <button
            type="button"
            onClick={onOpenContact}
            className="flex items-center justify-between gap-4 w-full cursor-pointer"
          >
            <span className="flex items-center gap-2.5 pl-1">
              <img
                src={profile.avatarUrl}
                alt={profile.shortName}
                className="w-7 h-7 rounded-lg object-cover shrink-0 border border-white/15"
              />
              <span className="flex items-center gap-2 text-xs font-medium text-[var(--fg)]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                <span>{profile.shortName}</span>
              </span>
            </span>

            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[var(--fg)] text-[#0B0D13] text-xs font-semibold">
              <span>Hire / Talk</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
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

      {/* Mobile Floating Bottom Action Pill (appears after scrolling past hero) */}
      <div
        className={`md:hidden transition-opacity duration-300 ${
          scrolled ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <button
          type="button"
          onClick={onOpenContact}
          className="mobile-cta cursor-pointer"
        >
          <img
            src={profile.avatarUrl}
            alt={profile.shortName}
            className="w-8 h-8 rounded-full object-cover shrink-0"
          />
          <span className="text-sm font-medium text-[var(--bg)] whitespace-nowrap">
            Let&apos;s work together →
          </span>
        </button>
      </div>
    </>
  );
};

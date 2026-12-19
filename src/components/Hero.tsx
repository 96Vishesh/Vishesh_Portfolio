import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Github, Linkedin, FileText, Mail } from 'lucide-react';
import { ProfileData, RESUME_PDF_URL, RESUME_PDF_FILENAME } from '../data/portfolioData';
import { useScatterText, EASE_OUT_EXPO } from './MotionPrimitives';

interface HeroProps {
  profile: ProfileData;
  onOpenContact: () => void;
}

const DOCK_CARDS = [
  {
    id: 'github',
    label: 'GitHub',
    sub: '@96Vishesh',
    tip: 'GitHub · Repositories & Architecture',
    href: 'https://github.com/96Vishesh',
    Icon: Github,
    tx: -286,
    ty: 6,
    rot: -4,
    delay: 50
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    sub: 'Connect',
    tip: 'LinkedIn · Career & Endorsements',
    href: 'https://www.linkedin.com/in/vishesh-s-811914234',
    Icon: Linkedin,
    tx: -152,
    ty: -6,
    rot: -2,
    delay: 0
  },
  {
    id: 'resume',
    label: 'Resume',
    sub: 'PDF CV',
    tip: 'Resume · Download PDF',
    href: RESUME_PDF_URL,
    download: RESUME_PDF_FILENAME,
    Icon: FileText,
    tx: 152,
    ty: -6,
    rot: 2,
    delay: 0
  },
  {
    id: 'contact',
    label: 'Contact',
    sub: 'Direct',
    tip: 'Contact · Schedule an Interview',
    href: '#contact',
    Icon: Mail,
    tx: 286,
    ty: 6,
    rot: 4,
    delay: 50
  }
];

export const Hero: React.FC<HeroProps> = ({ profile, onOpenContact }) => {
  const [stageHover, setStageHover] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [activeTip, setActiveTip] = useState<string | null>(null);
  const [cardOffsets, setCardOffsets] = useState<Record<number, { x: number; y: number }>>({});
  const [isMobile, setIsMobile] = useState(false);
  const [isCompactDesktop, setIsCompactDesktop] = useState(false);

  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const { ref: titleRef } = useScatterText();

  useEffect(() => {
    const t = setTimeout(() => setIntroDone(true), 1200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onResize = () => {
      setIsMobile(window.innerWidth <= 768);
      setIsCompactDesktop(window.innerWidth <= 1500);
    };
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const showFanned = !introDone || stageHover;
  const scaleFactor = !isMobile && isCompactDesktop ? 0.86 : 1;

  const handleCardMove = (idx: number, e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = cardRefs.current[idx];
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.24;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.24;
    setCardOffsets((prev) => ({ ...prev, [idx]: { x: dx, y: dy } }));
  };

  const handleCardLeave = (idx: number) => {
    setCardOffsets((prev) => ({ ...prev, [idx]: { x: 0, y: 0 } }));
    setActiveTip(null);
  };

  return (
    <section id="top" className="hero-section">
      {/* Subtle drifting atmospheric orb */}
      <div className="hero-kinetic" aria-hidden="true" />

      <div className="container-main relative z-10 flex flex-col items-center text-center gap-6">
        {/* Center Squircle Portrait + Horizontal Glass Action Dock */}
        <div
          onMouseEnter={() => !isMobile && setStageHover(true)}
          onMouseLeave={() => {
            setStageHover(false);
            setActiveTip(null);
          }}
          className="relative z-20 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0"
          style={{
            width: isMobile ? 'auto' : 760,
            height: isMobile ? 'auto' : Math.round(220 * scaleFactor)
          }}
        >
          {/* Distinct Frosted Telemetry Popup Reveal above Portrait */}
          <AnimatePresence>
            {!isMobile && activeTip && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: 4, scale: 0.96, filter: 'blur(4px)' }}
                transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 z-40 inline-flex items-center gap-2.5 px-4 py-1.5 rounded-xl bg-[#161B29]/95 backdrop-blur-xl border border-white/15 text-[var(--fg)] font-mono text-[11px] uppercase tracking-[0.08em] whitespace-nowrap shadow-[0_14px_34px_rgba(0,0,0,0.55)]"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" />
                <span>{activeTip}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Expanding Rounded-Squircle Portrait */}
          <div className="relative z-30 shrink-0">
            <div
              className="photo-pulse overflow-hidden border-2 border-[var(--line-solid)]"
              style={{
                borderRadius: showFanned ? 28 : 34,
                width: isMobile ? 148 : Math.round((showFanned ? 144 : 186) * scaleFactor),
                height: isMobile ? 186 : Math.round((showFanned ? 168 : 226) * scaleFactor),
                transition:
                  'width 0.55s cubic-bezier(0.34, 1.56, 0.64, 1), height 0.55s cubic-bezier(0.34, 1.56, 0.64, 1), border-radius 0.45s ease'
              }}
            >
              <img
                src={profile.avatarUrl}
                alt={profile.name}
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Live Availability Beacon */}
            {profile.openToOpportunities && (
              <span
                title="Open to engineering roles"
                style={{
                  position: 'absolute',
                  top: isMobile ? 12 : Math.round(14 * scaleFactor),
                  right: isMobile ? 12 : Math.round(14 * scaleFactor),
                  width: Math.round(15 * scaleFactor),
                  height: Math.round(15 * scaleFactor),
                  borderRadius: '50%',
                  background: '#22C55E',
                  boxShadow: '0 0 0 3px #0B0D13',
                  opacity: !isMobile && showFanned ? 0 : 1,
                  transform: !isMobile && showFanned ? 'scale(0.5)' : 'scale(1)',
                  transition: 'opacity 0.35s ease, transform 0.35s ease',
                  pointerEvents: 'none'
                }}
              />
            )}
          </div>

          {/* Fanned Glass Squircle Action Dock (Desktop) */}
          {!isMobile &&
            DOCK_CARDS.map((card, idx) => {
              const Icon = card.Icon;
              const mag = cardOffsets[idx] ?? { x: 0, y: 0 };
              const tx = showFanned ? Math.round(card.tx * scaleFactor) : 0;
              const ty = showFanned ? Math.round(card.ty * scaleFactor) : 0;
              const rot = showFanned ? card.rot : 0;

              return (
                <a
                  key={card.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  href={card.href}
                  download={card.download}
                  target={card.href.startsWith('http') ? '_blank' : undefined}
                  rel={card.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  onClick={
                    card.id === 'contact'
                      ? (e) => {
                          e.preventDefault();
                          onOpenContact();
                        }
                      : undefined
                  }
                  onMouseEnter={() => setActiveTip(card.tip)}
                  onMouseMove={(e) => handleCardMove(idx, e)}
                  onMouseLeave={() => handleCardLeave(idx)}
                  aria-label={card.label}
                  className="hero-dock-card group"
                  style={{
                    transform: `translate(calc(-50% + ${tx + mag.x}px), calc(-50% + ${
                      ty + mag.y
                    }px)) rotate(${rot}deg) scale(${showFanned ? scaleFactor : 0.78})`,
                    opacity: showFanned ? 1 : 0,
                    pointerEvents: showFanned ? 'auto' : 'none',
                    transition: `transform 0.55s cubic-bezier(0.34, 1.56, 0.64, 1) ${card.delay}ms, opacity 0.3s ease ${card.delay}ms, background 0.25s, border-color 0.25s`
                  }}
                >
                  <div className="flex flex-col items-center gap-1.5 px-2">
                    <div className="w-8 h-8 rounded-lg bg-white/[0.06] border border-white/10 flex items-center justify-center group-hover:border-sky-400/50 transition-colors">
                      <Icon className="w-4 h-4 text-sky-400" />
                    </div>
                    <span className="font-display text-xs font-medium text-[var(--fg)]">
                      {card.label}
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-[var(--fg-muted)]">
                      {card.sub}
                    </span>
                  </div>
                </a>
              );
            })}

          {/* Mobile Quick Pills */}
          {isMobile && (
            <div className="grid grid-cols-2 gap-2.5 w-full max-w-[300px] pt-2">
              {DOCK_CARDS.map((card) => (
                <a
                  key={card.id}
                  href={card.href}
                  download={card.download}
                  target={card.href.startsWith('http') ? '_blank' : undefined}
                  rel={card.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  onClick={
                    card.id === 'contact'
                      ? (e) => {
                          e.preventDefault();
                          onOpenContact();
                        }
                      : undefined
                  }
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-[var(--surface-elevated)] text-[var(--fg)] border border-[var(--line-solid)] text-xs font-mono uppercase tracking-wider"
                >
                  <card.Icon className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  <span>{card.label}</span>
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Role Label */}
        <p className="label mt-1">Software Developer &amp; Backend Engineer</p>

        {/* Giant Kinetic Scatter Headline */}
        <h1 ref={titleRef} className="hero-title cursor-default text-[var(--fg)]">
          <span className="hero-line-left">Code built</span>
          <span className="hero-line-right">
            <em className="serif-accent">to scale.</em>
          </span>
        </h1>

        <p className="max-w-[46ch] text-base sm:text-lg text-[var(--fg-muted)] leading-relaxed px-2">
          Vishesh Srivastava — Software Developer at Relu Consultancy &amp; MCA candidate engineering Java backends, Flutter apps, and AI pipelines.
        </p>
      </div>

      {/* Bottom Corner Editorial Meta */}
      <div className="hero-meta px-2 md:px-0">
        <div className="label text-center md:text-left">
          <span className="block text-[var(--fg)] font-medium">Available for full-time roles</span>
          <span className="hidden md:inline">Hover portrait for quick links</span>
        </div>
        <div className="label text-center md:text-right hidden sm:block">
          <span className="block text-[var(--fg)] font-medium">Java · Python · Flutter</span>
          <span>9.05 BCA (Rank 1) · MCA Candidate</span>
        </div>
      </div>
    </section>
  );
};

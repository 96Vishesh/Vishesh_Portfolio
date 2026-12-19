import React, { useState, useEffect, useRef } from 'react';
import { Github, Linkedin, FileText, Mail } from 'lucide-react';
import { ProfileData, RESUME_PDF_URL, RESUME_PDF_FILENAME } from '../data/portfolioData';
import { useScatterText } from './MotionPrimitives';

interface HeroProps {
  profile: ProfileData;
  onOpenContact: () => void;
}

const FAN_PILLS = [
  {
    id: 'github',
    label: 'GitHub',
    tip: 'GitHub · Code & Repos',
    href: 'https://github.com/96Vishesh',
    Icon: Github,
    tx: -260,
    ty: 36,
    rot: -22,
    delay: 40
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    tip: 'LinkedIn · Experience & Network',
    href: 'https://www.linkedin.com/in/vishesh-s-811914234',
    Icon: Linkedin,
    tx: -136,
    ty: 16,
    rot: -10,
    delay: 0
  },
  {
    id: 'resume',
    label: 'Resume',
    tip: 'Resume · Download PDF',
    href: RESUME_PDF_URL,
    download: RESUME_PDF_FILENAME,
    Icon: FileText,
    tx: 136,
    ty: 16,
    rot: 10,
    delay: 0
  },
  {
    id: 'contact',
    label: 'Contact',
    tip: 'Contact · Hire / Interview',
    href: '#contact',
    Icon: Mail,
    tx: 260,
    ty: 36,
    rot: 22,
    delay: 40
  }
];

export const Hero: React.FC<HeroProps> = ({ profile, onOpenContact }) => {
  const [stageHover, setStageHover] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [activeTip, setActiveTip] = useState<string | null>(null);
  const [pillOffsets, setPillOffsets] = useState<Record<number, { x: number; y: number }>>({});
  const [isMobile, setIsMobile] = useState(false);
  const [isCompactDesktop, setIsCompactDesktop] = useState(false);

  const pillRefs = useRef<(HTMLAnchorElement | null)[]>([]);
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
  const scaleFactor = !isMobile && isCompactDesktop ? 0.84 : 1;

  const handlePillMove = (idx: number, e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = pillRefs.current[idx];
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.30;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.30;
    setPillOffsets((prev) => ({ ...prev, [idx]: { x: dx, y: dy } }));
  };

  const handlePillLeave = (idx: number) => {
    setPillOffsets((prev) => ({ ...prev, [idx]: { x: 0, y: 0 } }));
    setActiveTip(null);
  };

  return (
    <section id="top" className="hero-section">
      {/* Subtle drifting atmospheric orb */}
      <div className="hero-kinetic" aria-hidden="true" />

      <div className="container-main relative z-10 flex flex-col items-center text-center gap-6">
        {/* Center Oval Portrait + Magnetic Fan Pills */}
        <div
          onMouseEnter={() => !isMobile && setStageHover(true)}
          onMouseLeave={() => {
            setStageHover(false);
            setActiveTip(null);
          }}
          className="relative z-20 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0"
          style={{
            width: isMobile ? 'auto' : 700,
            height: isMobile ? 'auto' : Math.round(230 * scaleFactor)
          }}
        >
          {/* Top Centered Platform Tooltip above Portrait */}
          {!isMobile && activeTip && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-11 left-1/2 -translate-x-1/2 z-40 px-4 py-1.5 rounded-full bg-[var(--fg)] text-[var(--bg)] font-mono text-[11px] uppercase tracking-[0.08em] whitespace-nowrap shadow-lg"
            >
              {activeTip}
            </div>
          )}
          {/* Expanding Oval Portrait */}
          <div className="relative z-30 shrink-0">
            <div
              className="photo-pulse overflow-hidden rounded-full border-2 border-white"
              style={{
                width: isMobile ? 148 : Math.round((showFanned ? 132 : 196) * scaleFactor),
                height: isMobile ? 194 : Math.round((showFanned ? 176 : 256) * scaleFactor),
                transition:
                  'width 0.55s cubic-bezier(0.34, 1.56, 0.64, 1), height 0.55s cubic-bezier(0.34, 1.56, 0.64, 1)'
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
                  top: isMobile ? 20 : Math.round(28 * scaleFactor),
                  right: isMobile ? 6 : Math.round(10 * scaleFactor),
                  width: Math.round(18 * scaleFactor),
                  height: Math.round(18 * scaleFactor),
                  borderRadius: '50%',
                  background: '#22C55E',
                  boxShadow: '0 0 0 3px #EFF2FB',
                  opacity: !isMobile && showFanned ? 0 : 1,
                  transform: !isMobile && showFanned ? 'scale(0.5)' : 'scale(1)',
                  transition: 'opacity 0.35s ease, transform 0.35s ease',
                  pointerEvents: 'none'
                }}
              />
            )}
          </div>

          {/* Fanned Floating Action Pills (Desktop) */}
          {!isMobile &&
            FAN_PILLS.map((pill, idx) => {
              const Icon = pill.Icon;
              const mag = pillOffsets[idx] ?? { x: 0, y: 0 };
              const tx = showFanned ? Math.round(pill.tx * scaleFactor) : 0;
              const ty = showFanned ? Math.round(pill.ty * scaleFactor) : 0;
              const rot = showFanned ? pill.rot : 0;

              return (
                <a
                  key={pill.id}
                  ref={(el) => {
                    pillRefs.current[idx] = el;
                  }}
                  href={pill.href}
                  download={pill.download}
                  target={pill.href.startsWith('http') ? '_blank' : undefined}
                  rel={pill.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  onClick={
                    pill.id === 'contact'
                      ? (e) => {
                          e.preventDefault();
                          onOpenContact();
                        }
                      : undefined
                  }
                  onMouseEnter={() => setActiveTip(pill.tip)}
                  onMouseMove={(e) => handlePillMove(idx, e)}
                  onMouseLeave={() => handlePillLeave(idx)}
                  aria-label={pill.label}
                  className="fan-pill group"
                  style={{
                    transform: `translate(calc(-50% + ${tx + mag.x}px), calc(-50% + ${
                      ty + mag.y
                    }px)) rotate(${rot}deg) scale(${showFanned ? scaleFactor : 0.72})`,
                    opacity: showFanned ? 1 : 0,
                    pointerEvents: showFanned ? 'auto' : 'none',
                    transition: `transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${pill.delay}ms, opacity 0.35s ease ${pill.delay}ms`
                  }}
                >
                  <div className="flex flex-col items-center gap-2">
                    <Icon className="w-6 h-6" />
                    <span className="font-mono text-[10px] uppercase tracking-wider opacity-70">
                      {pill.label}
                    </span>
                  </div>
                </a>
              );
            })}

          {/* Mobile Quick Pills */}
          {isMobile && (
            <div className="flex flex-wrap justify-center gap-2 pt-2">
              {FAN_PILLS.map((pill) => (
                <a
                  key={pill.id}
                  href={pill.href}
                  download={pill.download}
                  target={pill.href.startsWith('http') ? '_blank' : undefined}
                  rel={pill.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  onClick={
                    pill.id === 'contact'
                      ? (e) => {
                          e.preventDefault();
                          onOpenContact();
                        }
                      : undefined
                  }
                  className="px-3.5 py-2 rounded-full bg-white text-[var(--fg)] border border-[var(--line-solid)] text-xs font-mono uppercase tracking-wider shadow-xs"
                >
                  {pill.label}
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Role Label */}
        <p className="label mt-1">Software Developer &amp; Backend Engineer</p>

        {/* Giant Kinetic Scatter Headline */}
        <h1 ref={titleRef} className="hero-title cursor-default">
          <span className="hero-line-left">Code built</span>
          <span className="hero-line-right">
            <em className="serif-accent">to scale.</em>
          </span>
        </h1>

        <p className="max-w-[46ch] text-base sm:text-lg text-[var(--fg-muted)] leading-relaxed">
          Vishesh Srivastava — Software Developer at Relu Consultancy &amp; MCA candidate engineering Java backends, Flutter apps, and AI pipelines.
        </p>
      </div>

      {/* Bottom Corner Editorial Meta */}
      <div className="hero-meta px-5 md:px-0">
        <div className="label text-left">
          <span className="block text-[var(--fg)] font-medium">Available for full-time roles</span>
          <span>Hover portrait for quick links</span>
        </div>
        <div className="label text-right hidden sm:block">
          <span className="block text-[var(--fg)] font-medium">Java · Python · Flutter</span>
          <span>9.05 BCA (Rank 1) · MCA Candidate</span>
        </div>
      </div>
    </section>
  );
};

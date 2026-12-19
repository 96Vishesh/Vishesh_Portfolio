import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Copy, Check } from 'lucide-react';
import { ProfileData, RESUME_PDF_URL, RESUME_PDF_FILENAME } from '../data/portfolioData';
import { useScatterText } from './MotionPrimitives';
import { useToast } from './Toast';

interface ContactSectionProps {
  profile: ProfileData;
  onOpenContactModal: () => void;
  onOpenProfileEditor: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  profile,
  onOpenContactModal,
  onOpenProfileEditor
}) => {
  const { ref: ctaTitleRef } = useScatterText();
  const [cursorTip, setCursorTip] = useState<{ x: number; y: number } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const { showToast } = useToast();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      showToast({ type: 'success', title: 'Email copied', description: profile.email });
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <footer
      id="contact"
      style={{
        padding: 'calc(var(--section-pad) * 0.65) 0 3rem 0',
        background: 'var(--bg-alt)',
        color: 'var(--fg)',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div className="container-main relative z-10">
        <h2
          ref={ctaTitleRef}
          className="footer-cta display-text cursor-default"
        >
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              setCursorTip(null);
              onOpenContactModal();
            }}
            onMouseMove={(e) => setCursorTip({ x: e.clientX, y: e.clientY + 26 })}
            onMouseLeave={() => setCursorTip(null)}
            className="text-[#EFF2FB] no-underline cursor-pointer"
          >
            Let&apos;s build
            <br />
            <em className="serif-accent">something.</em>
          </a>
        </h2>

        <div className="socials-footer">
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={RESUME_PDF_URL} download={RESUME_PDF_FILENAME}>
            Resume PDF
          </a>
          <button type="button" onClick={handleCopyEmail}>
            {copiedEmail ? 'Email Copied ✓' : 'Copy Email'}
          </button>
        </div>

        <div className="pt-8 border-t border-[#EFF2FB]/15 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-wider text-[#EFF2FB]/45">
          <span>{profile.name} · Software Developer</span>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={onOpenProfileEditor}
              className="hover:text-[#EFF2FB] transition-colors cursor-pointer"
            >
              Edit Session Data
            </button>
            <span>Press ⌘K to jump</span>
          </div>
        </div>
      </div>

      {/* Floating Cursor Pill over Footer CTA */}
      {cursorTip && (
        <div
          aria-hidden="true"
          className="fixed z-50 pointer-events-none px-4 py-1.5 rounded-full bg-[#EFF2FB] text-[#0B0D13] font-mono text-[11px] uppercase tracking-wider -translate-x-1/2 shadow-lg hidden md:block"
          style={{ left: cursorTip.x, top: cursorTip.y }}
        >
          Open Contact Sheet →
        </div>
      )}
    </footer>
  );
};

/* Full-Screen Midnight Editorial Contact Sheet (kova.me cm-overlay) */
interface ContactOverlayModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: ProfileData;
}

const ROLE_PILLS = ['Full-Time Software Dev', 'Backend / Spring Boot', 'Flutter Mobile', 'AI & Automation'];

export const ContactOverlayModal: React.FC<ContactOverlayModalProps> = ({
  isOpen,
  onClose,
  profile
}) => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [selectedRoles, setSelectedRoles] = useState<string[]>(['Full-Time Software Dev']);
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  const toggleRole = (role: string) => {
    setSelectedRoles((prev) =>
      prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role]
    );
  };

  const handleOpenMail = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Interview / Role Inquiry${company ? ` from ${company}` : ''}`;
    const body = [
      `Hi ${profile.shortName},`,
      '',
      name ? `From: ${name}${company ? ` (${company})` : ''}` : '',
      selectedRoles.length ? `Interest: ${selectedRoles.join(', ')}` : '',
      notes ? `\n${notes}` : ''
    ]
      .filter(Boolean)
      .join('\n');

    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="cm-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Contact form"
        >
          <button
            type="button"
            onClick={onClose}
            className="cm-close"
            aria-label="Close contact sheet"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="cm-inner">
            <h2 className="display-text text-[clamp(2.6rem,6.5vw,4.8rem)] leading-[1.02] text-[#EFF2FB] mb-10">
              Let&apos;s talk{' '}
              <em className="serif-accent">work.</em>
            </h2>

            <form onSubmit={handleOpenMail} className="space-y-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#EFF2FB]/55 mb-3">
                  Role or Inquiry Focus
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {ROLE_PILLS.map((role) => {
                    const active = selectedRoles.includes(role);
                    return (
                      <button
                        key={role}
                        type="button"
                        onClick={() => toggleRole(role)}
                        className={`cm-pill ${active ? 'cm-pill--active' : ''}`}
                      >
                        {role}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#EFF2FB]/55 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="cm-input"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#EFF2FB]/55 mb-2">
                    Company / Team
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Engineering Team"
                    className="cm-input"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#EFF2FB]/55 mb-2">
                  Brief Note
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share role details, timeline, or interview link"
                  className="cm-input resize-y"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button type="submit" className="cm-submit">
                  Compose Email →
                </button>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="cm-pill inline-flex items-center gap-2"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? `Copied ${profile.email}` : profile.email}</span>
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  FolderGit2,
  FileText,
  Cpu,
  Copy,
  ArrowRight,
  CornerDownLeft,
  Settings,
  Mail
} from 'lucide-react';
import { PROJECTS_LIST, DOCUMENT_CATALOG, SKILL_CATEGORIES, ProfileData } from '../data/portfolioData';
import { useToast } from './Toast';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (slug: string) => void;
  onSelectDocument: (slug: string) => void;
  onSelectSkill: (skillName: string) => void;
  profile: ProfileData;
  onOpenContact: () => void;
  onOpenProfileEditor: () => void;
}

export function CommandPalette({
  isOpen,
  onClose,
  onSelectProject,
  onSelectDocument,
  onSelectSkill,
  profile,
  onOpenContact,
  onOpenProfileEditor
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const { showToast } = useToast();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
      setQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  interface SearchItem {
    id: string;
    type: 'section' | 'project' | 'document' | 'skill' | 'action';
    title: string;
    subtitle: string;
    icon: React.ReactNode;
    action: () => void;
  }

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    onClose();
  };

  const items: SearchItem[] = [
    {
      id: 'sec-top',
      type: 'section',
      title: 'Jump to Hero',
      subtitle: 'Overview & interactive portrait links',
      icon: <ArrowRight className="w-4 h-4" />,
      action: () => jumpTo('top')
    },
    {
      id: 'sec-cap',
      type: 'section',
      title: 'Jump to Capabilities',
      subtitle: 'Backend, Mobile, and AI Automation',
      icon: <ArrowRight className="w-4 h-4" />,
      action: () => jumpTo('capabilities')
    },
    {
      id: 'sec-work',
      type: 'section',
      title: 'Jump to Case Studies',
      subtitle: 'Selected engineering work & builds index',
      icon: <FolderGit2 className="w-4 h-4" />,
      action: () => jumpTo('work')
    },
    {
      id: 'sec-exp',
      type: 'section',
      title: 'Jump to Track Record',
      subtitle: 'Relu Consultancy, education, topology & stack',
      icon: <Cpu className="w-4 h-4" />,
      action: () => jumpTo('experience')
    },
    {
      id: 'act-contact',
      type: 'action',
      title: 'Open Contact Sheet',
      subtitle: 'Send role inquiry or copy email',
      icon: <Mail className="w-4 h-4" />,
      action: () => {
        onClose();
        onOpenContact();
      }
    },
    {
      id: 'act-copy-email',
      type: 'action',
      title: `Copy email (${profile.email})`,
      subtitle: 'Copy contact address to clipboard',
      icon: <Copy className="w-4 h-4" />,
      action: () => {
        navigator.clipboard.writeText(profile.email);
        showToast({ type: 'success', title: 'Email copied', description: profile.email });
        onClose();
      }
    },
    {
      id: 'act-edit-profile',
      type: 'action',
      title: 'Edit session profile data',
      subtitle: 'Update bio, links, or export JSON',
      icon: <Settings className="w-4 h-4" />,
      action: () => {
        onOpenProfileEditor();
        onClose();
      }
    },
    ...PROJECTS_LIST.map((proj) => ({
      id: `proj-${proj.slug}`,
      type: 'project' as const,
      title: proj.title,
      subtitle: `${proj.category} · ${proj.technologies.slice(0, 3).join(', ')}`,
      icon: <FolderGit2 className="w-4 h-4" />,
      action: () => {
        onSelectProject(proj.slug);
        onClose();
      }
    })),
    ...DOCUMENT_CATALOG.map((doc) => ({
      id: `doc-${doc.slug}`,
      type: 'document' as const,
      title: doc.title,
      subtitle: `${doc.category} · ${doc.fileType}`,
      icon: <FileText className="w-4 h-4" />,
      action: () => {
        onSelectDocument(doc.slug);
        onClose();
      }
    })),
    ...SKILL_CATEGORIES.flatMap((cat) =>
      cat.skills
        .filter((s) => s.relatedProjects.length > 0)
        .map((skill) => ({
          id: `skill-${skill.name}`,
          type: 'skill' as const,
          title: `Filter work by ${skill.name}`,
          subtitle: `${cat.title} · ${skill.levelDescription}`,
          icon: <Cpu className="w-4 h-4" />,
          action: () => {
            onSelectSkill(skill.name);
            onClose();
          }
        }))
    )
  ];

  const filteredItems = items.filter((item) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      item.title.toLowerCase().includes(q) ||
      item.subtitle.toLowerCase().includes(q) ||
      item.type.toLowerCase().includes(q)
    );
  });

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (filteredItems.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        filteredItems[selectedIndex].action();
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[2000] flex items-start justify-center pt-16 md:pt-28 px-4 bg-black/75 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
            className="w-full max-w-2xl bg-[var(--surface-card)] text-[var(--fg)] border border-[var(--line-solid)] rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[75vh]"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Quick command palette"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[var(--line)] bg-[var(--bg)]">
              <Search className="w-4 h-4 text-[var(--fg-muted)] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Search case studies, architecture docs, or skills"
                className="w-full bg-transparent text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:outline-none"
              />
              <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 text-[11px] font-mono text-[var(--fg-muted)] bg-[var(--surface-card)] border border-[var(--line-solid)] rounded">
                ESC
              </kbd>
            </div>

            <div className="flex-1 overflow-y-auto p-2 space-y-0.5">
              {filteredItems.length === 0 ? (
                <div className="py-12 text-center text-[var(--fg-muted)] text-sm">
                  No matching commands or projects found.
                </div>
              ) : (
                filteredItems.map((item, idx) => {
                  const isSelected = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.action}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[var(--fg)] text-[var(--bg)]'
                          : 'text-[var(--fg)] hover:bg-[var(--surface-elevated)]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`p-2 rounded-xl shrink-0 ${
                            isSelected ? 'bg-black/15 text-[var(--bg)]' : 'bg-[var(--bg)] border border-[var(--line)]'
                          }`}
                        >
                          {item.icon}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium truncate">{item.title}</p>
                          <p
                            className={`text-xs truncate mt-0.5 ${
                              isSelected ? 'text-[var(--bg)]/70' : 'text-[var(--fg-muted)]'
                            }`}
                          >
                            {item.subtitle}
                          </p>
                        </div>
                      </div>
                      {isSelected && (
                        <span className="flex items-center gap-1 text-[11px] font-mono shrink-0">
                          <span>Open</span>
                          <CornerDownLeft className="w-3 h-3" />
                        </span>
                      )}
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between px-5 py-3 border-t border-[var(--line)] bg-[var(--bg)] text-[11px] text-[var(--fg-muted)] font-mono">
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Select</span>
                <span>ESC Close</span>
              </div>
              <span>{profile.name}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

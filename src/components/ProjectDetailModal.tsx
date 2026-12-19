import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink, Github, FileText, CheckCircle2, AlertTriangle, Copy } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { useToast } from './Toast';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectDoc: (slug: string) => void;
  onFilterTech: (tech: string) => void;
}

export function ProjectDetailModal({
  project,
  onClose,
  onSelectDoc,
  onFilterTech
}: ProjectDetailModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'architecture' | 'challenges' | 'deliverables'>('overview');
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const { showToast } = useToast();

  useEffect(() => {
    setActiveTab('overview');
    setSelectedNode(null);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  const activeArchitectureNode = project
    ? project.architectureNodes.find((n) => n.id === selectedNode) || project.architectureNodes[0]
    : null;

  const handleCopyLink = () => {
    if (!project) return;
    const url = `${window.location.origin}${window.location.pathname}#project-${project.slug}`;
    navigator.clipboard.writeText(url);
    showToast({ type: 'success', title: 'Case study link copied' });
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[2000] flex items-center justify-center p-4 md:p-6 bg-black/75 backdrop-blur-md overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
            className="w-full max-w-4xl bg-[var(--surface-card)] text-[var(--fg)] border border-[var(--line-solid)] rounded-3xl shadow-2xl overflow-hidden my-auto flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 p-5 sm:p-8 border-b border-[var(--line)] bg-[var(--bg)]">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--fg-muted)] mb-2">
                  <span>{project.category}</span>
                  <span>·</span>
                  <span className="text-emerald-400">{project.status}</span>
                </div>
                <h2 className="font-display text-xl sm:text-3xl font-medium tracking-[-0.02em] text-[var(--fg)] break-words">
                  {project.title}
                </h2>
                <p className="text-xs sm:text-sm text-[var(--fg-muted)] mt-1">{project.subtitle}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="w-10 h-10 rounded-full border border-[var(--line-solid)] bg-[var(--surface-card)] text-[var(--fg)] hover:bg-[var(--fg)] hover:text-[var(--bg)] transition-colors flex items-center justify-center cursor-pointer"
                  aria-label="Copy link"
                >
                  <Copy className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-10 h-10 rounded-full border border-[var(--line-solid)] bg-[var(--surface-card)] text-[var(--fg)] hover:bg-[var(--fg)] hover:text-[var(--bg)] hover:rotate-90 transition-all flex items-center justify-center cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 px-6 sm:px-8 py-3 border-b border-[var(--line)] bg-[var(--bg-alt)] text-xs">
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'architecture', label: 'Architecture' },
                { id: 'challenges', label: 'Decisions' },
                { id: 'deliverables', label: 'Docs & Repo' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`px-4 py-1.5 rounded-full font-medium transition-colors cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-[var(--fg)] text-[var(--bg)]'
                      : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto overscroll-contain p-5 sm:p-8 space-y-6 text-sm bg-[var(--surface-card)]">
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <div className="p-5 rounded-2xl bg-[var(--bg)] border border-[var(--line)]">
                    <p className="label mb-2">Summary</p>
                    <p className="text-base leading-relaxed text-[var(--fg)]">{project.summary}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-5 rounded-2xl bg-[var(--bg)] border border-[var(--line)]">
                      <div className="flex items-center gap-2 font-mono text-xs uppercase text-rose-400 mb-2">
                        <AlertTriangle className="w-4 h-4" />
                        <span>Problem</span>
                      </div>
                      <p className="text-sm text-[var(--fg-muted)] leading-relaxed">{project.problem}</p>
                    </div>
                    <div className="p-5 rounded-2xl bg-[var(--bg)] border border-[var(--line)]">
                      <div className="flex items-center gap-2 font-mono text-xs uppercase text-emerald-400 mb-2">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Solution</span>
                      </div>
                      <p className="text-sm text-[var(--fg-muted)] leading-relaxed">{project.solution}</p>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-[var(--surface-elevated)] border border-[var(--line-solid)] text-[var(--fg)]">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-sky-400 mb-1">
                      Role &amp; Ownership
                    </p>
                    <p className="text-sm leading-relaxed">{project.myRole}</p>
                  </div>

                  <div>
                    <p className="label mb-3">Key Features</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {project.keyFeatures.map((feat, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 rounded-xl bg-[var(--bg)] border border-[var(--line)] text-xs sm:text-sm text-[var(--fg)] flex items-start gap-2.5"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-1.5 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="label mb-2">Technologies (click to filter)</p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <button
                          key={tech}
                          type="button"
                          onClick={() => {
                            onFilterTech(tech);
                            onClose();
                          }}
                          className="px-3.5 py-1.5 rounded-full border border-[var(--line-solid)] bg-[var(--bg)] hover:bg-[var(--fg)] hover:text-[var(--bg)] font-mono text-xs transition-colors cursor-pointer"
                        >
                          {tech}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'architecture' && (
                <div className="space-y-6">
                  <div className="p-5 rounded-2xl bg-[var(--bg)] border border-[var(--line)]">
                    <p className="label mb-2">Architecture Overview</p>
                    <p className="text-sm text-[var(--fg-muted)] leading-relaxed">{project.architectureOverview}</p>
                  </div>

                  <div>
                    <p className="label mb-3">Component Topology</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                      {project.architectureNodes.map((node) => {
                        const isSelected = (selectedNode || project.architectureNodes[0]?.id) === node.id;
                        return (
                          <button
                            key={node.id}
                            type="button"
                            onClick={() => setSelectedNode(node.id)}
                            className={`p-4 rounded-2xl border text-left transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-[var(--fg)] text-[var(--bg)] border-[var(--fg)]'
                                : 'bg-[var(--bg)] text-[var(--fg)] border-[var(--line)] hover:border-[var(--line-solid)]'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-semibold text-sm">{node.label}</span>
                              <span className="font-mono text-[10px] uppercase opacity-60">{node.type}</span>
                            </div>
                            <p className="text-xs opacity-75 line-clamp-2">{node.description}</p>
                          </button>
                        );
                      })}
                    </div>

                    {activeArchitectureNode && (
                      <div className="p-5 rounded-2xl bg-[var(--surface-elevated)] border border-[var(--line-solid)]">
                        <p className="font-display font-medium text-base mb-1">{activeArchitectureNode.label}</p>
                        <p className="text-xs sm:text-sm text-[var(--fg-muted)] mb-2 leading-relaxed">
                          {activeArchitectureNode.description}
                        </p>
                        <p className="font-mono text-xs text-sky-400">
                          Stack: {activeArchitectureNode.technologies.join(', ')}
                        </p>
                      </div>
                    )}
                  </div>

                  <div>
                    <p className="label mb-3">Data Flow</p>
                    <div className="space-y-2">
                      {project.dataFlow.map((step, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-xl bg-[var(--bg)] border border-[var(--line)] font-mono text-xs text-[var(--fg)]"
                        >
                          {step}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'challenges' && (
                <div className="space-y-4">
                  {project.challengesAndDecisions.map((item, idx) => (
                    <div key={idx} className="p-5 rounded-2xl bg-[var(--bg)] border border-[var(--line)] space-y-3">
                      <div>
                        <p className="font-mono text-[11px] uppercase text-rose-400">Challenge</p>
                        <p className="text-sm font-medium text-[var(--fg)] mt-0.5">{item.challenge}</p>
                      </div>
                      <div>
                        <p className="font-mono text-[11px] uppercase text-sky-400">Decision</p>
                        <p className="text-sm text-[var(--fg)] mt-0.5">{item.decision}</p>
                      </div>
                      <div className="pt-2 border-t border-[var(--line)]">
                        <p className="font-mono text-[11px] uppercase text-emerald-400">Rationale</p>
                        <p className="text-sm text-[var(--fg-muted)] mt-0.5">{item.rationale}</p>
                      </div>
                    </div>
                  ))}

                  <div className="p-5 rounded-2xl bg-[var(--bg)] border border-[var(--line)]">
                    <p className="label mb-1">Testing &amp; Verification</p>
                    <p className="text-sm text-[var(--fg-muted)] leading-relaxed">{project.testingAndValidation}</p>
                  </div>
                </div>
              )}

              {activeTab === 'deliverables' && (
                <div className="space-y-5">
                  <div>
                    <p className="label mb-3">Technical Documents</p>
                    {project.documentationSlugs.length === 0 ? (
                      <p className="text-sm text-[var(--fg-muted)] p-4 rounded-2xl bg-[var(--bg)] border border-[var(--line)]">
                        Additional architectural documents available on request.
                      </p>
                    ) : (
                      <div className="space-y-2.5">
                        {project.documentationSlugs.map((slug) => (
                          <div
                            key={slug}
                            className="flex items-center justify-between p-4 rounded-2xl bg-[var(--bg)] border border-[var(--line)]"
                          >
                            <div className="flex items-center gap-3">
                              <FileText className="w-4 h-4 text-sky-400" />
                              <span className="font-mono text-xs font-medium text-[var(--fg)]">{slug}</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                onSelectDoc(slug);
                                onClose();
                              }}
                              className="px-4 py-1.5 rounded-full bg-[var(--fg)] text-[var(--bg)] text-xs font-medium cursor-pointer"
                            >
                              Open
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-2xl bg-[var(--bg)] border border-[var(--line)]">
                    <div className="flex items-center gap-3">
                      <Github className="w-4 h-4 text-[var(--fg)]" />
                      <div>
                        <p className="text-xs font-semibold text-[var(--fg)]">Repository</p>
                        <p className="font-mono text-xs text-[var(--fg-muted)]">
                          {project.repoUrl || 'Available on request'}
                        </p>
                      </div>
                    </div>
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--fg)] text-[var(--bg)] text-xs font-medium"
                      >
                        <span>GitHub</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-6 sm:px-8 py-4 border-t border-[var(--line)] bg-[var(--bg)] text-xs">
              <span className="font-mono text-[var(--fg-muted)]">{project.title}</span>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 rounded-full bg-[var(--fg)] text-[var(--bg)] font-medium cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

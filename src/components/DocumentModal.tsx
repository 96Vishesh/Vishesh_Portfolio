import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Download, Copy, Check, FileText, Code2, Database, Layers } from 'lucide-react';
import { DocumentItem } from '../data/portfolioData';
import { useToast } from './Toast';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface DocumentModalProps {
  document: DocumentItem | null;
  onClose: () => void;
  onSelectProject?: (slug: string) => void;
}

export function DocumentModal({ document, onClose, onSelectProject }: DocumentModalProps) {
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    if (!document) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [document, onClose]);

  const handleCopy = () => {
    if (!document) return;
    navigator.clipboard.writeText(document.content);
    setCopied(true);
    showToast({ type: 'success', title: 'Document copied to clipboard' });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!document) return;
    const url =
      document.fileUrl ??
      URL.createObjectURL(new Blob([document.content], { type: 'text/plain;charset=utf-8' }));
    const link = window.document.createElement('a');
    link.href = url;
    link.download = document.downloadFileName;
    window.document.body.appendChild(link);
    link.click();
    window.document.body.removeChild(link);
    if (!document.fileUrl) URL.revokeObjectURL(url);
    showToast({ type: 'success', title: 'Download started', description: document.downloadFileName });
  };

  const getDocIcon = (fileType: DocumentItem['fileType']) => {
    switch (fileType) {
      case 'SQL':
        return <Database className="w-5 h-5 text-emerald-400" />;
      case 'OpenAPI':
        return <Code2 className="w-5 h-5 text-sky-400" />;
      case 'Markdown':
        return <Layers className="w-5 h-5 text-sky-400" />;
      default:
        return <FileText className="w-5 h-5 text-[var(--fg)]" />;
    }
  };

  const lines = document ? document.content.split('\n') : [];

  return (
    <AnimatePresence>
      {document && (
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
            className="w-full max-w-4xl bg-[var(--surface-card)] text-[var(--fg)] border border-[var(--line-solid)] rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-start justify-between gap-3 p-5 sm:p-6 border-b border-[var(--line)] bg-[var(--bg)]">
              <div className="flex items-start gap-3 min-w-0">
                <div className="p-2.5 rounded-xl bg-[var(--surface-card)] border border-[var(--line-solid)] shrink-0">
                  {getDocIcon(document.fileType)}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase text-[var(--fg-muted)] mb-1">
                    <span>{document.category}</span>
                    <span>·</span>
                    <span>{document.fileType}</span>
                  </div>
                  <h2 className="font-display font-medium text-lg sm:text-xl text-[var(--fg)] truncate">
                    {document.title}
                  </h2>
                  <p className="text-xs text-[var(--fg-muted)] mt-1 max-w-2xl">
                    {document.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="w-10 h-10 rounded-full border border-[var(--line-solid)] bg-[var(--surface-card)] text-[var(--fg)] hover:bg-[var(--fg)] hover:text-[var(--bg)] flex items-center justify-center cursor-pointer"
                  aria-label="Copy document content"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex items-center gap-1.5 h-10 px-3.5 sm:px-4 rounded-full bg-[var(--fg)] text-[var(--bg)] text-xs font-medium cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Download</span>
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

            <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-5 bg-[var(--bg)] text-[var(--fg)] font-mono text-xs">
              <div className="space-y-0.5">
                {lines.map((line, idx) => (
                  <div key={idx} className="flex hover:bg-white/[0.04] py-0.5 px-2 rounded">
                    <span className="text-[var(--fg-muted)] select-none w-10 text-right pr-4 shrink-0">
                      {idx + 1}
                    </span>
                    <span className="text-[var(--fg)]/90 whitespace-pre-wrap font-mono text-[11px] leading-relaxed break-words">
                      {line}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between px-6 py-3.5 border-t border-[var(--line)] bg-[var(--bg-alt)] text-xs text-[var(--fg-muted)] font-mono">
              <div className="flex items-center gap-3">
                <span>{document.downloadFileName}</span>
                <span>·</span>
                <span>{lines.length} lines</span>
              </div>
              {document.projectSlug && onSelectProject && (
                <button
                  type="button"
                  onClick={() => {
                    onSelectProject(document.projectSlug!);
                    onClose();
                  }}
                  className="text-[var(--fg)] font-semibold hover:underline cursor-pointer"
                >
                  View case study →
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

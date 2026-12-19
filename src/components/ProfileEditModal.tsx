import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Save, Copy, Check, FileText, Settings, Upload } from 'lucide-react';
import { ProfileData } from '../data/portfolioData';
import { useToast } from './Toast';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface ProfileEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: ProfileData;
  onSaveProfile: (updated: ProfileData) => void;
}

export function ProfileEditModal({
  isOpen,
  onClose,
  profile,
  onSaveProfile
}: ProfileEditModalProps) {
  const [formData, setFormData] = useState<ProfileData>({ ...profile });
  const [activeTab, setActiveTab] = useState<'edit' | 'instructions' | 'json'>('edit');
  const [copiedJson, setCopiedJson] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    setFormData({ ...profile });
  }, [profile, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(formData);
    showToast({ type: 'success', title: 'Profile updated', description: 'Changes applied to active session.' });
    onClose();
  };

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(formData, null, 2));
    setCopiedJson(true);
    showToast({ type: 'success', title: 'JSON copied', description: 'Paste into src/data/portfolioData.ts' });
    setTimeout(() => setCopiedJson(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 12 }}
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
            className="w-full max-w-2xl bg-[var(--surface-card)] text-[var(--fg)] border border-[var(--line-solid)] rounded-3xl shadow-2xl overflow-hidden my-auto flex flex-col max-h-[88vh]"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-center justify-between p-6 border-b border-[var(--line)] bg-[var(--bg)]">
              <div className="flex items-center gap-2.5">
                <Settings className="w-4 h-4 text-sky-400" />
                <div>
                  <h2 className="font-display text-base font-semibold text-[var(--fg)]">
                    Profile &amp; Session Settings
                  </h2>
                  <p className="text-xs text-[var(--fg-muted)]">
                    Edit live metadata or export JSON for source config
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-full border border-[var(--line-solid)] bg-[var(--surface-card)] text-[var(--fg)] hover:bg-[var(--fg)] hover:text-[var(--bg)] hover:rotate-90 transition-all flex items-center justify-center cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-1.5 px-6 py-3 border-b border-[var(--line)] bg-[var(--bg-alt)] text-xs">
              {[
                { id: 'edit', label: 'Live Editor' },
                { id: 'instructions', label: 'Asset Guide' },
                { id: 'json', label: 'JSON Export' }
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

            <div className="flex-1 overflow-y-auto p-6 space-y-4 text-xs">
              {activeTab === 'edit' && (
                <form onSubmit={handleSave} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[var(--fg-muted)] mb-1 font-mono">Full Name</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg)] border border-[var(--line-solid)] text-[var(--fg)] focus:outline-none focus:border-[var(--fg)]"
                      />
                    </div>
                    <div>
                      <label className="block text-[var(--fg-muted)] mb-1 font-mono">Short Name</label>
                      <input
                        type="text"
                        value={formData.shortName}
                        onChange={(e) => setFormData({ ...formData, shortName: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg)] border border-[var(--line-solid)] text-[var(--fg)] focus:outline-none focus:border-[var(--fg)]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[var(--fg-muted)] mb-1 font-mono">Role</label>
                    <input
                      type="text"
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg)] border border-[var(--line-solid)] text-[var(--fg)] focus:outline-none focus:border-[var(--fg)]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[var(--fg-muted)] mb-1 font-mono">Email</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg)] border border-[var(--line-solid)] text-[var(--fg)] focus:outline-none focus:border-[var(--fg)]"
                      />
                    </div>
                    <div>
                      <label className="block text-[var(--fg-muted)] mb-1 font-mono">Availability Note</label>
                      <input
                        type="text"
                        value={formData.opportunityNote}
                        onChange={(e) => setFormData({ ...formData, opportunityNote: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg)] border border-[var(--line-solid)] text-[var(--fg)] focus:outline-none focus:border-[var(--fg)]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[var(--fg-muted)] mb-1 font-mono">GitHub URL</label>
                      <input
                        type="text"
                        value={formData.github}
                        onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg)] border border-[var(--line-solid)] text-[var(--fg)] focus:outline-none focus:border-[var(--fg)]"
                      />
                    </div>
                    <div>
                      <label className="block text-[var(--fg-muted)] mb-1 font-mono">LinkedIn URL</label>
                      <input
                        type="text"
                        value={formData.linkedin}
                        onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg)] border border-[var(--line-solid)] text-[var(--fg)] focus:outline-none focus:border-[var(--fg)]"
                      />
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-4 py-2 rounded-full border border-[var(--line-solid)] bg-[var(--bg)] text-[var(--fg)] cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[var(--fg)] text-[var(--bg)] font-medium cursor-pointer"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>Save Changes</span>
                    </button>
                  </div>
                </form>
              )}

              {activeTab === 'instructions' && (
                <div className="space-y-4 leading-relaxed text-[var(--fg-muted)]">
                  <div className="p-4 rounded-2xl bg-[var(--bg)] border border-[var(--line)] space-y-2">
                    <h3 className="font-semibold text-[var(--fg)] flex items-center gap-1.5 text-sm">
                      <Upload className="w-4 h-4 text-sky-400" />
                      <span>Updating Resume PDF</span>
                    </h3>
                    <p>
                      Replace the PDF at <code className="text-[var(--fg)] font-mono">src/assets/resume/Vishesh_Srivastava_Resume.pdf</code>.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[var(--bg)] border border-[var(--line)] space-y-2">
                    <h3 className="font-semibold text-[var(--fg)] flex items-center gap-1.5 text-sm">
                      <FileText className="w-4 h-4 text-sky-400" />
                      <span>Adding Projects &amp; Topology</span>
                    </h3>
                    <p>
                      Append entries to <code className="text-[var(--fg)] font-mono">PROJECTS_LIST</code> inside <code className="text-[var(--fg)] font-mono">src/data/portfolioData.ts</code>.
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'json' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--fg-muted)] font-mono">Current Profile JSON</span>
                    <button
                      type="button"
                      onClick={handleCopyJson}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[var(--fg)] text-[var(--bg)] font-mono cursor-pointer"
                    >
                      {copiedJson ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedJson ? 'Copied' : 'Copy JSON'}</span>
                    </button>
                  </div>
                  <pre className="p-4 rounded-2xl bg-[var(--bg)] border border-[var(--line)] text-[var(--fg)] text-[11px] font-mono max-h-72 overflow-y-auto">
                    {JSON.stringify(formData, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

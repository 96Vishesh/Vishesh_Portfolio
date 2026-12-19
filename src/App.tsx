/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import { ToastProvider, useToast } from './components/Toast';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { RingCarousel } from './components/RingCarousel';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection, ContactOverlayModal } from './components/ContactSection';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { DocumentModal } from './components/DocumentModal';
import { CommandPalette } from './components/CommandPalette';
import { ProfileEditModal } from './components/ProfileEditModal';
import {
  INITIAL_PROFILE,
  ProfileData,
  PROJECTS_LIST,
  DOCUMENT_CATALOG,
  ProjectItem,
  DocumentItem
} from './data/portfolioData';

function PortfolioApp() {
  const [profile, setProfile] = useState<ProfileData>(INITIAL_PROFILE);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [profileEditorOpen, setProfileEditorOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedDocument, setSelectedDocument] = useState<DocumentItem | null>(null);
  const [activeTechFilter, setActiveTechFilter] = useState<string | null>(null);

  const { showToast } = useToast();

  // Deep linking hash listener
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#project-')) {
        const slug = hash.replace('#project-', '');
        const proj = PROJECTS_LIST.find((p) => p.slug === slug);
        if (proj) setSelectedProject(proj);
      } else if (hash.startsWith('#doc-')) {
        const slug = hash.replace('#doc-', '');
        const doc = DOCUMENT_CATALOG.find((d) => d.slug === slug);
        if (doc) setSelectedDocument(doc);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleSelectProjectSlug = (slug: string) => {
    const proj = PROJECTS_LIST.find((p) => p.slug === slug);
    if (proj) {
      setSelectedProject(proj);
      window.history.pushState(null, '', `#project-${slug}`);
    }
  };

  const handleSelectDocumentSlug = (slug: string) => {
    const doc = DOCUMENT_CATALOG.find((d) => d.slug === slug);
    if (doc) {
      setSelectedDocument(doc);
      window.history.pushState(null, '', `#doc-${slug}`);
    }
  };

  const handleFilterTech = (tech: string) => {
    setActiveTechFilter(tech);
    showToast({
      type: 'info',
      title: `Filtered work by ${tech}`
    });
    const workEl = document.getElementById('work');
    if (workEl) {
      workEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)] relative">
      <Navbar
        profile={profile}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        onOpenContact={() => setContactOpen(true)}
      />

      <main>
        <Hero
          profile={profile}
          onOpenContact={() => setContactOpen(true)}
        />

        <RingCarousel onSelectProject={handleSelectProjectSlug} />

        <CapabilitiesSection onFilterTech={handleFilterTech} />

        <ProjectsSection
          onSelectProject={handleSelectProjectSlug}
          activeTechFilter={activeTechFilter}
          onClearTechFilter={() => setActiveTechFilter(null)}
        />

        <ExperienceSection onFilterTech={handleFilterTech} />
      </main>

      <ContactSection
        profile={profile}
        onOpenContactModal={() => setContactOpen(true)}
        onOpenProfileEditor={() => setProfileEditorOpen(true)}
      />

      <ContactOverlayModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
        profile={profile}
      />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => {
          setSelectedProject(null);
          if (window.location.hash.startsWith('#project-')) {
            window.history.pushState(null, '', window.location.pathname);
          }
        }}
        onSelectDoc={handleSelectDocumentSlug}
        onFilterTech={handleFilterTech}
      />

      <DocumentModal
        document={selectedDocument}
        onClose={() => {
          setSelectedDocument(null);
          if (window.location.hash.startsWith('#doc-')) {
            window.history.pushState(null, '', window.location.pathname);
          }
        }}
        onSelectProject={handleSelectProjectSlug}
      />

      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onSelectProject={handleSelectProjectSlug}
        onSelectDocument={handleSelectDocumentSlug}
        onSelectSkill={handleFilterTech}
        profile={profile}
        onOpenContact={() => setContactOpen(true)}
        onOpenProfileEditor={() => setProfileEditorOpen(true)}
      />

      <ProfileEditModal
        isOpen={profileEditorOpen}
        onClose={() => setProfileEditorOpen(false)}
        profile={profile}
        onSaveProfile={setProfile}
      />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <PortfolioApp />
      </ToastProvider>
    </MotionConfig>
  );
}

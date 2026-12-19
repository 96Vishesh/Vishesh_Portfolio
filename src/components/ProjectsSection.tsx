import React, { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { PROJECTS_LIST, ProjectItem } from '../data/portfolioData';
import heroWorkspaceImg from '../assets/images/hero_developer_workspace_1791638257221.jpg';
import mobileInterfaceImg from '../assets/images/project_mobile_interface_1791638283780.jpg';
import { useScatterText, EASE_OUT_EXPO } from './MotionPrimitives';

interface ProjectsSectionProps {
  onSelectProject: (slug: string) => void;
  activeTechFilter: string | null;
  onClearTechFilter: () => void;
}

const FLAGSHIP_SLUGS = ['flowforge', 'shelf-sync', 'music-library', 'cafe-ease'];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onSelectProject,
  activeTechFilter,
  onClearTechFilter
}) => {
  const { ref: workHeadingRef } = useScatterText();
  const { ref: indexHeadingRef } = useScatterText();

  // Floating cursor-following preview state for .cs-row (kova.me mR)
  const revealRef = useRef<HTMLDivElement>(null);
  const targetPos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);
  const activeOnce = useRef(false);
  const [hoveredRow, setHoveredRow] = useState<ProjectItem | null>(null);

  const tickPos = useCallback(() => {
    const el = revealRef.current;
    if (!el) return;
    currentPos.current.x += (targetPos.current.x - currentPos.current.x) * 0.20;
    currentPos.current.y += (targetPos.current.y - currentPos.current.y) * 0.20;
    el.style.left = `${currentPos.current.x}px`;
    el.style.top = `${currentPos.current.y}px`;
    rafRef.current = requestAnimationFrame(tickPos);
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleRowEnter = (proj: ProjectItem, e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(hover: none)').matches) return;
    if (!activeOnce.current) {
      currentPos.current = { x: e.clientX, y: e.clientY };
      targetPos.current = { x: e.clientX, y: e.clientY };
      activeOnce.current = true;
      rafRef.current = requestAnimationFrame(tickPos);
    }
    setHoveredRow(proj);
    const el = revealRef.current;
    if (el) {
      el.classList.add('active');
      el.classList.remove('snapping');
      void el.offsetWidth;
      el.classList.add('snapping');
    }
  };

  const handleRowMove = (e: React.MouseEvent<HTMLDivElement>) => {
    targetPos.current = { x: e.clientX, y: e.clientY };
  };

  const handleRowLeave = () => {
    const el = revealRef.current;
    if (el) el.classList.remove('active');
  };

  const filteredProjects = useMemo(() => {
    if (!activeTechFilter) return PROJECTS_LIST;
    return PROJECTS_LIST.filter((p) =>
      p.technologies.some((t) => t.toLowerCase() === activeTechFilter.toLowerCase())
    );
  }, [activeTechFilter]);

  const flagshipProjects = useMemo(() => {
    if (activeTechFilter) return filteredProjects;
    return FLAGSHIP_SLUGS.map((s) => PROJECTS_LIST.find((p) => p.slug === s)).filter(
      (p): p is ProjectItem => Boolean(p)
    );
  }, [activeTechFilter, filteredProjects]);

  const indexProjects = useMemo(() => {
    if (activeTechFilter) return [];
    return PROJECTS_LIST.filter((p) => !FLAGSHIP_SLUGS.includes(p.slug));
  }, [activeTechFilter]);

  const renderShowcaseVisual = (project: ProjectItem) => {
    if (project.slug === 'flowforge') {
      return (
        <div className="relative w-full aspect-[4/3] sm:aspect-auto sm:h-full">
          <img
            src={heroWorkspaceImg}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101219]/85 via-transparent to-transparent p-4 sm:p-6 flex items-end justify-between text-[#EFF2FB]">
            <span className="font-mono text-[10px] sm:text-xs uppercase tracking-wider px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-md">
              Python · Flask · Selenium · PostgreSQL
            </span>
          </div>
        </div>
      );
    }

    if (project.slug === 'music-library') {
      return (
        <div className="relative w-full aspect-[4/3] sm:aspect-auto sm:h-full">
          <img
            src={mobileInterfaceImg}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101219]/80 via-transparent to-transparent p-4 sm:p-6 flex items-end justify-between text-[#EFF2FB]">
            <span className="font-mono text-[10px] sm:text-xs uppercase tracking-wider px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-md">
              Flutter · Dart · Mobile Audio
            </span>
          </div>
        </div>
      );
    }

    if (project.slug === 'shelf-sync') {
      return (
        <div className="w-full min-h-[250px] sm:h-full bg-[#141824] text-[#EFF2FB] p-5 sm:p-8 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-2 font-mono text-[11px] sm:text-xs text-[#EFF2FB]/50">
            <span className="truncate">SPRING BOOT · JPA</span>
            <span className="text-emerald-400 shrink-0">ACID SAFE</span>
          </div>
          <div className="space-y-2.5 font-mono text-xs">
            {[
              { tier: '01 API', detail: 'POST /api/v1/inventory/allocate' },
              { tier: '02 SVC', detail: '@Transactional StockAllocationService' },
              { tier: '03 DB', detail: 'FK-enforced warehouse_ledger lock' }
            ].map((row) => (
              <div
                key={row.tier}
                className="p-3 rounded-xl bg-[#0B0D13]/75 border border-white/10 flex items-center justify-between gap-2.5"
              >
                <span className="text-sky-400 shrink-0">{row.tier}</span>
                <span className="text-[#EFF2FB]/85 truncate">{row.detail}</span>
              </div>
            ))}
          </div>
          <div className="font-mono text-[11px] text-[#EFF2FB]/45">
            5-tier enterprise inventory architecture
          </div>
        </div>
      );
    }

    // CafeEase or fallback visual card
    return (
      <div className="w-full min-h-[250px] sm:h-full bg-[#151A28] text-[#EFF2FB] p-5 sm:p-8 flex flex-col justify-between gap-4">
        <div className="flex items-center justify-between gap-2 font-mono text-[11px] sm:text-xs text-[#EFF2FB]/50">
          <span className="truncate">{project.category}</span>
          <span className="text-sky-400 shrink-0">{project.architectureNodes.length} LAYERS</span>
        </div>
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 gap-2.5 font-mono text-xs">
          {project.architectureNodes.slice(0, 4).map((node, i) => (
            <div
              key={node.id}
              className="p-3 rounded-xl bg-[#0B0D13]/75 border border-white/10 space-y-1 min-w-0"
            >
              <span className="text-[10px] text-[#EFF2FB]/45 block">0{i + 1} · {node.type}</span>
              <p className="text-[#EFF2FB] font-medium truncate">{node.label}</p>
            </div>
          ))}
        </div>
        <div className="font-mono text-[11px] text-[#EFF2FB]/50 truncate">
          {project.technologies.slice(0, 4).join(' · ')}
        </div>
      </div>
    );
  };

  return (
    <section id="work" className="py-16 md:py-24">
      <div className="container-main">
        {/* Header + Filter Clear Pill */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <p className="label mb-3">Selected Work</p>
            <h2
              ref={workHeadingRef}
              className="text-[clamp(2.5rem,5.5vw,5rem)] font-normal tracking-[-0.03em] leading-[0.95] text-[var(--fg)] cursor-default"
            >
              In-depth <em className="serif-accent">case studies.</em>
            </h2>
          </div>

          {activeTechFilter && (
            <button
              type="button"
              onClick={onClearTechFilter}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--fg)] text-[var(--bg)] font-mono text-xs uppercase tracking-wider self-start md:self-auto cursor-pointer"
            >
              <span>Filter: {activeTechFilter}</span>
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Staggered 2-Column Editorial Showcase (kova.me tR) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
          {flagshipProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.75, delay: (idx % 2) * 0.12, ease: EASE_OUT_EXPO }}
              onClick={() => onSelectProject(project.slug)}
              className={`product-card cursor-pointer group ${
                idx % 2 === 1 ? 'md:mt-20' : ''
              }`}
            >
              <div className="product-img-wrap relative">
                <div className="product-img-wrap-media">
                  {renderShowcaseVisual(project)}
                </div>
                <span className="absolute top-3.5 right-3.5 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[var(--fg)] text-[var(--bg)] flex items-center justify-center shadow-lg opacity-100 md:opacity-0 md:group-hover:opacity-100 scale-95 md:scale-75 md:group-hover:scale-100 transition-all duration-300">
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </span>
              </div>

              <div className="px-1 space-y-1.5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[var(--fg)]">
                    {project.title}
                  </h3>
                  <span className="label shrink-0">{project.category}</span>
                </div>
                <p className="text-sm sm:text-base text-[var(--fg-muted)] line-clamp-2 leading-relaxed">
                  {project.subtitle} — {project.summary}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Full-Width Engineering Index with Cursor-Following Preview (kova.me mR) */}
        {indexProjects.length > 0 && (
          <div className="mt-24 md:mt-32">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="label mb-3">Archive &amp; Experiments</p>
                <h3
                  ref={indexHeadingRef}
                  className="text-[clamp(2rem,4vw,3.5rem)] font-normal tracking-[-0.03em] text-[var(--fg)] cursor-default"
                >
                  More <em className="serif-accent">builds.</em>
                </h3>
              </div>
              <p className="label">Hover a row to preview · Click to inspect</p>
            </div>

            <div className="cs-list" onMouseLeave={handleRowLeave}>
              {indexProjects.map((proj) => (
                <div
                  key={proj.id}
                  onMouseEnter={(e) => handleRowEnter(proj, e)}
                  onMouseMove={handleRowMove}
                  onClick={() => onSelectProject(proj.slug)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(proj.slug);
                    }
                  }}
                  className="cs-row"
                >
                  <div className="pr-8 min-w-0">
                    <h4 className="cs-title text-[var(--fg)]">{proj.title}</h4>
                    <p className="text-sm text-[var(--fg-muted)] mt-1">{proj.subtitle}</p>
                    <p className="sm:hidden font-mono text-[11px] uppercase tracking-wider text-[var(--fg-muted)] mt-2">
                      {proj.category} · {proj.technologies.slice(0, 3).join(', ')}
                    </p>
                  </div>

                  <div className="text-right shrink-0 hidden sm:block pr-8">
                    <p className="label">{proj.category}</p>
                    <p className="font-mono text-xs text-[var(--fg-muted)] mt-1">
                      {proj.technologies.slice(0, 3).join(' · ')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Cursor-following Floating Snap Preview */}
      <div ref={revealRef} className="hover-reveal hidden md:block" aria-hidden="true">
        {hoveredRow && (
          <div className="w-full h-full p-6 flex flex-col justify-between bg-[#1A2030] text-[#EFF2FB]">
            <div className="flex items-center justify-between font-mono text-[11px] text-[#EFF2FB]/55">
              <span>{hoveredRow.category}</span>
              <span className="text-emerald-400">{hoveredRow.status}</span>
            </div>
            <div>
              <p className="font-display text-2xl font-medium">{hoveredRow.title}</p>
              <p className="text-xs text-[#EFF2FB]/70 mt-2 line-clamp-3 leading-relaxed">
                {hoveredRow.summary}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {hoveredRow.technologies.slice(0, 4).map((t) => (
                <span
                  key={t}
                  className="px-2 py-0.5 rounded-full bg-white/10 font-mono text-[10px] text-[#EFF2FB]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

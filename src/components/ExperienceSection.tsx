import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, RotateCcw, Layers, Database, Server, Globe, ShieldCheck, Code2 } from 'lucide-react';
import {
  EXPERIENCE_LIST,
  EDUCATION_LIST,
  CERTIFICATIONS,
  PROJECTS_LIST,
  ArchitectureNode
} from '../data/portfolioData';
import { useScatterText, EASE_OUT_EXPO } from './MotionPrimitives';

interface ExperienceSectionProps {
  onFilterTech: (tech: string) => void;
}

const TOOL_TILES = [
  'Java',
  'Spring Boot',
  'Python',
  'Flask',
  'Flutter',
  'Dart',
  'PostgreSQL',
  'MySQL',
  'Selenium',
  'Hibernate / JPA',
  'Docker',
  'Git & GitHub'
];

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ onFilterTech }) => {
  const { ref: trackTitleRef } = useScatterText();
  const [selectedSlug, setSelectedSlug] = useState<'shelf-sync' | 'flowforge' | 'safewalk'>('shelf-sync');
  const [simStep, setSimStep] = useState<number>(-1);
  const [isSimulating, setIsSimulating] = useState(false);

  const activeProj = PROJECTS_LIST.find((p) => p.slug === selectedSlug) || PROJECTS_LIST[1];

  const handleSimulate = () => {
    if (isSimulating) {
      setIsSimulating(false);
      setSimStep(-1);
      return;
    }
    setIsSimulating(true);
    setSimStep(0);
    let step = 0;
    const total = activeProj.dataFlow.length;
    const id = window.setInterval(() => {
      step += 1;
      if (step < total) {
        setSimStep(step);
      } else {
        window.clearInterval(id);
        setIsSimulating(false);
      }
    }, 900);
  };

  const getNodeIcon = (type: ArchitectureNode['type']) => {
    switch (type) {
      case 'client':
        return <Globe className="w-4 h-4 text-sky-400" />;
      case 'gateway':
        return <Server className="w-4 h-4 text-sky-400" />;
      case 'database':
        return <Database className="w-4 h-4 text-emerald-400" />;
      case 'external':
        return <ShieldCheck className="w-4 h-4 text-amber-300" />;
      case 'cache':
        return <Code2 className="w-4 h-4 text-rose-300" />;
      default:
        return <Layers className="w-4 h-4 text-[#EFF2FB]" />;
    }
  };

  return (
    <section
      id="experience"
      style={{
        background: 'var(--bg-alt)',
        color: 'var(--fg)',
        borderTop: '1px solid var(--line)',
        padding: 'var(--section-pad) 0 calc(var(--section-pad) * 0.5) 0'
      }}
    >
      <div className="container-main">
        {/* Header + 2x2 Stat Grid (kova.me pR layout) */}
        <header className="mb-16 md:mb-24 flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10 lg:gap-16">
          <h2
            ref={trackTitleRef}
            className="display-text font-normal text-[clamp(2.55rem,7vw,6.8rem)] leading-[0.95] tracking-[-0.03em] text-[#EFF2FB] cursor-default shrink-0"
          >
            Track{' '}
            <em className="serif-accent block">record.</em>
          </h2>

          <div className="grid grid-cols-2 gap-x-5 sm:gap-x-14 gap-y-6 w-full lg:w-auto">
            {[
              { label: 'Current Role', value: 'Relu Consultancy' },
              { label: 'Graduate Study', value: 'MCA · SRM Univ' },
              { label: 'Undergrad Rank', value: '9.05 BCA · #1' },
              { label: 'Shipped Systems', value: '9 Projects' }
            ].map((stat) => (
              <div
                key={stat.label}
                className="border-t border-[#EFF2FB]/20 pt-3 min-w-0"
              >
                <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#EFF2FB]/45 mb-1">
                  {stat.label}
                </div>
                <div className="font-display text-base sm:text-xl font-medium tracking-[-0.02em] text-[#EFF2FB]">
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
        </header>

        {/* Alternating Experience & Education Rows */}
        <div className="divide-y divide-[#EFF2FB]/15 border-y border-[#EFF2FB]/15">
          {EXPERIENCE_LIST.map((exp) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
              className="py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
            >
              <div className="lg:col-span-4 space-y-2">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#EFF2FB]/50">
                  {exp.period}
                </p>
                <h3 className="font-display text-3xl sm:text-4xl font-medium text-[#EFF2FB]">
                  {exp.company}
                </h3>
                <p className="text-base text-sky-300 font-medium">{exp.role}</p>
              </div>

              <div className="lg:col-span-8 space-y-6">
                <ul className="space-y-3.5 text-base text-[#EFF2FB]/80 leading-relaxed">
                  <li>
                    Developed a cross-platform consumer booking app in Flutter (event discovery, seat selection, and payment flows) in an Agile Git workflow.
                  </li>
                  <li>
                    Built an automated Python + LLM LinkedIn &amp; email lead-extraction service that monitors activity, verifies contacts, and sequences personalized outreach.
                  </li>
                  <li>
                    Integrated REST APIs across mobile screens and documented service contracts for cross-team engineering velocity.
                  </li>
                </ul>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3.5 py-1.5 rounded-full border border-[#EFF2FB]/20 font-mono text-xs text-[#EFF2FB]/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Education & Certifications Row */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
            className="py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
          >
            <div className="lg:col-span-4 space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#EFF2FB]/50">
                2021 – Present
              </p>
              <h3 className="font-display text-3xl sm:text-4xl font-medium text-[#EFF2FB]">
                Education &amp; <em className="serif-accent">Credentials</em>
              </h3>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {EDUCATION_LIST.map((edu) => (
                <div key={edu.id} className="space-y-1.5">
                  <p className="font-mono text-xs text-[#EFF2FB]/50">{edu.period}</p>
                  <h4 className="font-display text-xl font-medium text-[#EFF2FB]">{edu.degree}</h4>
                  <p className="text-sm text-[#EFF2FB]/70">{edu.institution}</p>
                  <p className="font-mono text-xs text-emerald-400 pt-1">
                    {edu.scoreLabel}: {edu.scoreValue}
                    {edu.honors ? ` · ${edu.honors}` : ''}
                  </p>
                </div>
              ))}

              <div className="sm:col-span-2 pt-4 border-t border-[#EFF2FB]/10">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#EFF2FB]/45 mb-3">
                  Certifications
                </p>
                <div className="flex flex-wrap gap-2">
                  {CERTIFICATIONS.map((c) => (
                    <span
                      key={c}
                      className="px-3 py-1.5 rounded-full bg-white/[0.06] border border-[#EFF2FB]/15 text-xs text-[#EFF2FB]/85"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Integrated Interactive System Simulator inside Dark Section */}
        <div id="architecture" className="py-16 md:py-24 border-b border-[#EFF2FB]/15">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#EFF2FB]/50 mb-3">
                System Blueprint
              </p>
              <h3 className="font-display text-3xl sm:text-4xl font-medium text-[#EFF2FB]">
                Live Request <em className="serif-accent">Topology</em>
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(['shelf-sync', 'flowforge', 'safewalk'] as const).map((slug) => {
                const p = PROJECTS_LIST.find((item) => item.slug === slug);
                if (!p) return null;
                const active = selectedSlug === slug;
                return (
                  <button
                    key={slug}
                    type="button"
                    onClick={() => {
                      setSelectedSlug(slug);
                      setIsSimulating(false);
                      setSimStep(-1);
                    }}
                    className={`px-4 py-2 rounded-full font-mono text-xs transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#EFF2FB] text-[#0B0D13] font-medium'
                        : 'border border-[#EFF2FB]/25 text-[#EFF2FB]/75 hover:border-[#EFF2FB]/60'
                    }`}
                  >
                    {p.title}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={handleSimulate}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-400 text-[#0B0D13] font-mono text-xs font-semibold cursor-pointer hover:bg-sky-300 transition-colors"
              >
                {isSimulating ? (
                  <>
                    <RotateCcw className="w-3.5 h-3.5 animate-spin" />
                    <span>Step {simStep + 1}/{activeProj.dataFlow.length}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>Simulate Flow</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeProj.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
            >
              {activeProj.architectureNodes.map((node, i) => {
                const hit =
                  isSimulating &&
                  simStep >= 0 &&
                  simStep % activeProj.architectureNodes.length === i;
                return (
                  <div
                    key={node.id}
                    className={`p-4 rounded-2xl border transition-all duration-300 ${
                      hit
                        ? 'border-sky-400 bg-sky-400/15 -translate-y-1'
                        : 'border-[#EFF2FB]/15 bg-white/[0.03]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      {getNodeIcon(node.type)}
                      <span className="font-mono text-[10px] uppercase text-[#EFF2FB]/45">
                        0{i + 1} · {node.type}
                      </span>
                    </div>
                    <h4 className="font-display text-base font-medium text-[#EFF2FB]">
                      {node.label}
                    </h4>
                    <p className="text-xs text-[#EFF2FB]/65 mt-1.5 line-clamp-2 leading-relaxed">
                      {node.description}
                    </p>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {simStep >= 0 && activeProj.dataFlow[simStep] && (
            <div className="mt-4 px-4 py-3 rounded-xl bg-white/[0.06] border border-sky-400/40 font-mono text-xs text-sky-300">
              {activeProj.dataFlow[simStep]}
            </div>
          )}
        </div>

        {/* Tool Matrix with Bottom-Up Ink Wipe Hover (kova.me tool-item) */}
        <div id="stack" className="pt-16 md:pt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#EFF2FB]/50 mb-2">
                Core Stack
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#EFF2FB]">
                Click any technology to filter projects
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {TOOL_TILES.map((tool) => (
              <button
                key={tool}
                type="button"
                onClick={() => onFilterTech(tool)}
                className="tool-item"
              >
                <span>{tool}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

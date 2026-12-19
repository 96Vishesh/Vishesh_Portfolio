import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import heroWorkspaceImg from '../assets/images/hero_developer_workspace_1791638257221.jpg';
import mobileInterfaceImg from '../assets/images/project_mobile_interface_1791638283780.jpg';
import { useScatterText, EASE_OUT_EXPO } from './MotionPrimitives';

interface CapabilitiesSectionProps {
  onFilterTech: (tech: string) => void;
}

const CAPABILITY_CARDS = [
  {
    id: 'backend',
    title: 'Backend & APIs',
    filterTech: 'Spring Boot',
    pills: ['Java', 'Spring Boot', 'Hibernate / JPA', 'PostgreSQL', 'REST Contracts'],
    visualType: 'code' as const
  },
  {
    id: 'mobile',
    title: 'Mobile Engineering',
    filterTech: 'Flutter',
    pills: ['Flutter', 'Dart', 'Booking Flows', 'State Architecture', 'REST Sync'],
    visualType: 'image' as const,
    img: mobileInterfaceImg
  },
  {
    id: 'ai',
    title: 'AI & Automation',
    filterTech: 'Python',
    pills: ['Python', 'Flask', 'LLM Outreach', 'Selenium', 'NLP Matching'],
    visualType: 'image' as const,
    img: heroWorkspaceImg
  }
];

const QUICK_TAGS = ['Spring Boot', 'Python', 'Flutter', 'PostgreSQL', 'Selenium'];

export const CapabilitiesSection: React.FC<CapabilitiesSectionProps> = ({ onFilterTech }) => {
  const { ref: introTitleRef } = useScatterText();
  const { ref: capTitleRef } = useScatterText();

  return (
    <>
      {/* Editorial Introduction Section (kova.me QM layout) */}
      <section id="about" className="py-16 md:py-24">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-7">
              <p className="label mb-5">Introduction</p>
              <h2
                ref={introTitleRef}
                className="text-[clamp(2rem,3.6vw,3.5rem)] leading-[1.18] tracking-[-0.03em] font-normal text-[var(--fg)] max-w-[22ch] cursor-default"
              >
                I build reliable software that turns messy rules into{' '}
                <em className="serif-accent">effortless systems.</em>
              </h2>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
              className="lg:col-span-5 space-y-6 lg:pt-10"
            >
              <p className="text-base sm:text-lg leading-[1.65] text-[var(--fg-muted)]">
                Currently a Flutter Developer at Relu Consultancy building production consumer mobile apps and Python + LLM lead pipelines, alongside an MCA at SRM University.
              </p>

              <div className="flex flex-wrap gap-2.5 pt-2">
                {QUICK_TAGS.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => onFilterTech(tag)}
                      className="tag min-h-[44px] inline-flex items-center text-sm sm:text-base"
                    >
                      {tag}
                    </button>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="container-main">
        <div className="divider" />
      </div>

      {/* 3-Column Capability Cards (kova.me svc-grid / svc-card) */}
      <section id="capabilities" className="py-20 md:py-28">
        <div className="container-main">
          <div className="text-center mb-14 md:mb-20">
            <h2
              ref={capTitleRef}
              className="text-[clamp(2.8rem,6.5vw,6.4rem)] font-normal tracking-[-0.03em] leading-[0.95] text-[var(--fg)] cursor-default"
            >
              What I <em className="serif-accent">build.</em>
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[var(--fg-muted)] max-w-[44ch] mx-auto">
              Three engineering disciplines I ship in production. Hover a card to inspect the stack.
            </p>
          </div>

          <div className="svc-grid">
            {CAPABILITY_CARDS.map((card, idx) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.65, delay: idx * 0.1, ease: EASE_OUT_EXPO }}
                onClick={() => onFilterTech(card.filterTech)}
                className="svc-card"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onFilterTech(card.filterTech);
                  }
                }}
              >
                <div className="svc-card__media">
                  <div className="svc-card__media-inner">
                    {card.visualType === 'image' ? (
                      <div className="relative w-full h-full">
                        <img
                          src={card.img}
                          alt={card.title}
                          className="w-full h-full object-cover"
                        />
                        <div
                          aria-hidden="true"
                          className="md:hidden absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0B0D13]/90 via-[#0B0D13]/45 to-transparent"
                        />
                      </div>
                    ) : (
                      <div className="w-full h-full bg-[#0B0D13] p-5 sm:p-7 pb-28 md:pb-7 flex flex-col justify-between text-[#EFF2FB]">
                        <div className="flex items-center justify-between font-mono text-[11px] text-[#EFF2FB]/50">
                          <span>InventoryController.java</span>
                          <span className="text-[#34D399]">200 OK</span>
                        </div>
                        <div className="space-y-2 font-mono text-[11px] sm:text-xs text-[#EFF2FB]/85">
                          <div className="p-2.5 sm:p-3 rounded-xl bg-white/5 border border-white/10">
                            <span className="text-sky-400">@Transactional</span>
                            <p className="mt-0.5 truncate">allocateStock(skuId, qty)</p>
                          </div>
                          <div className="p-2.5 sm:p-3 rounded-xl bg-white/5 border border-white/10">
                            <span className="text-emerald-400">POSTGRES</span>
                            <p className="mt-0.5 truncate">SELECT FOR UPDATE → COMMIT</p>
                          </div>
                          <div className="hidden md:block p-3 rounded-xl bg-white/5 border border-white/10">
                            <span className="text-amber-300">SPRING REST</span>
                            <p className="mt-0.5 truncate">POST /api/v1/orders/dispatch</p>
                          </div>
                        </div>
                        <div className="hidden md:block text-[11px] font-mono text-[#EFF2FB]/40">
                          Spring Boot · Hibernate · SQL
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Slide-up Pills */}
                  <div className="svc-card__pills">
                    {card.pills.map((pill) => (
                      <span key={pill} className="svc-pill">
                        {pill}
                      </span>
                    ))}
                  </div>

                  {/* Top-Right Arrow Pop Badge */}
                  <span className="svc-card__arrow" aria-hidden="true">
                    <ArrowUpRight className="w-5 h-5" />
                  </span>
                </div>

                <div className="svc-card__title flex items-center justify-between">
                  <span>{card.title}</span>
                  <span className="font-mono text-xs text-[var(--fg-muted)]">0{idx + 1}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

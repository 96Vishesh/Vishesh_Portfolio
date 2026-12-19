import React, { useRef, useState, useEffect } from 'react';
import { useReducedMotion } from 'motion/react';
import heroWorkspaceImg from '../assets/images/hero_developer_workspace_1791638257221.jpg';
import mobileInterfaceImg from '../assets/images/project_mobile_interface_1791638283780.jpg';
import { PROJECTS_LIST } from '../data/portfolioData';

interface RingCarouselProps {
  onSelectProject: (slug: string) => void;
}

const RING_ITEMS = [
  { type: 'image' as const, src: heroWorkspaceImg, title: 'FlowForge', subtitle: 'Python · Flask · Selenium', slug: 'flowforge' },
  { type: 'card' as const, title: 'ShelfSync', subtitle: 'Spring Boot · PostgreSQL', metric: 'ACID Inventory Engine', bg: '#101219', accent: '#60A5FA', slug: 'shelf-sync' },
  { type: 'image' as const, src: mobileInterfaceImg, title: 'Music Library', subtitle: 'Flutter · Dart', slug: 'music-library' },
  { type: 'card' as const, title: 'CafeEase', subtitle: 'Java · Spring Boot · MySQL', metric: 'Order State Lifecycle', bg: '#181B26', accent: '#34D399', slug: 'cafe-ease' },
  { type: 'card' as const, title: 'TrackNinja', subtitle: 'Geospatial · AI Safety', metric: 'Risk Cluster Mapping', bg: '#121722', accent: '#FBBF24', slug: 'safewalk' },
  { type: 'card' as const, title: 'PhishGuard', subtitle: 'ML · URL Lexical Analysis', metric: 'Threat Classification', bg: '#15131E', accent: '#F87171', slug: 'phishguard' },
  { type: 'card' as const, title: 'ARtify', subtitle: 'OpenCV · WebRTC', metric: 'Facial Landmarks', bg: '#0E141C', accent: '#38BDF8', slug: 'artify' },
  { type: 'card' as const, title: 'Relu Consultancy', subtitle: 'Flutter Developer', metric: 'Booking App & LLM Pipelines', bg: '#101219', accent: '#A78BFA', slug: 'flowforge' },
  { type: 'card' as const, title: 'Agro Gradio', subtitle: 'Python · Gradio AI', metric: 'Crop Advisory Model', bg: '#121A17', accent: '#4ADE80', slug: 'agro-gradio' },
  { type: 'card' as const, title: 'RecEngine', subtitle: 'Collaborative Filtering', metric: 'Product Discovery API', bg: '#161522', accent: '#FB923C', slug: 'ecommerce-recommendation' }
];

export const RingCarousel: React.FC<RingCarouselProps> = ({ onSelectProject }) => {
  const rotRef = useRef(0);
  const [rot, setRot] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const velRef = useRef({ vel: -0.28 });
  const dragRef = useRef({
    active: false,
    startX: 0,
    startRot: 0,
    dragVel: 0,
    lastX: 0,
    lastTime: 0,
    moved: 0
  });

  useEffect(() => {
    const onResize = () => {
      setIsMobile(window.innerWidth <= 768);
      setIsCompact(window.innerWidth <= 1500 && window.innerWidth > 768);
    };
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (shouldReduceMotion) return;
    let rafId: number;
    const idleVel = -0.28;

    const tick = () => {
      if (!dragRef.current.active) {
        velRef.current.vel += (idleVel - velRef.current.vel) * 0.025;
        rotRef.current += velRef.current.vel;
        setRot(rotRef.current);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [shouldReduceMotion]);

  const count = RING_ITEMS.length;
  const radius = Math.round((304 / 2 + 22) / Math.tan(Math.PI / count));
  const scale = !isMobile && isCompact ? 0.85 : isMobile ? 0.72 : 1;

  const startDrag = (clientX: number) => {
    dragRef.current = {
      active: true,
      startX: clientX,
      startRot: rotRef.current,
      dragVel: 0,
      lastX: clientX,
      lastTime: Date.now(),
      moved: 0
    };
    setDragging(true);
  };

  const moveDrag = (clientX: number) => {
    if (!dragRef.current.active) return;
    const now = Date.now();
    const dt = now - dragRef.current.lastTime;
    if (dt > 0) {
      dragRef.current.dragVel = (clientX - dragRef.current.lastX) / dt;
    }
    dragRef.current.lastX = clientX;
    dragRef.current.lastTime = now;
    const dx = clientX - dragRef.current.startX;
    dragRef.current.moved = Math.max(dragRef.current.moved, Math.abs(dx));
    rotRef.current = dragRef.current.startRot + dx * 0.28;
    setRot(rotRef.current);
  };

  const endDrag = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    velRef.current.vel = Math.max(-3.5, Math.min(3.5, dragRef.current.dragVel * 4.5));
    setDragging(false);
  };

  return (
    <section
      className="relative z-20 -mt-10 md:-mt-16 pb-16 overflow-hidden"
      aria-label="Interactive project showcase ring"
    >
      <div
        className="ring-carousel"
        style={{ cursor: dragging ? 'grabbing' : 'grab' }}
        onMouseDown={(e) => {
          e.preventDefault();
          startDrag(e.clientX);
        }}
        onMouseMove={(e) => moveDrag(e.clientX)}
        onMouseUp={endDrag}
        onMouseLeave={endDrag}
        onTouchStart={(e) => startDrag(e.touches[0].clientX)}
        onTouchMove={(e) => moveDrag(e.touches[0].clientX)}
        onTouchEnd={endDrag}
      >
        <div
          className="ring-scene"
          style={{
            transform: `scale(${scale}) rotateY(${rot}deg)`
          }}
        >
          {RING_ITEMS.map((item, idx) => {
            const exists = PROJECTS_LIST.some((p) => p.slug === item.slug);
            return (
              <div
                key={`${item.title}-${idx}`}
                className="ring-card"
                style={{
                  transform: `rotateY(${idx * (360 / count)}deg) translateZ(${radius}px)`
                }}
                onClick={() => {
                  if (dragRef.current.moved < 8 && exists) {
                    onSelectProject(item.slug);
                  }
                }}
              >
                {item.type === 'image' ? (
                  <div className="relative w-full h-full">
                    <img
                      src={item.src}
                      alt={item.title}
                      draggable={false}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent p-4 flex flex-col justify-end text-white">
                      <span className="font-display font-semibold text-base leading-tight">
                        {item.title}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-white/75 mt-1">
                        {item.subtitle}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div
                    className="w-full h-full p-5 flex flex-col justify-between text-[#EFF2FB]"
                    style={{ background: item.bg }}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: item.accent }}
                      />
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#EFF2FB]/50">
                        {item.subtitle}
                      </span>
                    </div>
                    <div>
                      <p className="font-display text-2xl font-medium tracking-tight text-white">
                        {item.title}
                      </p>
                      <p className="text-xs text-[#EFF2FB]/70 mt-1">{item.metric}</p>
                    </div>
                    <div className="pt-2 border-t border-white/10 flex items-center justify-between font-mono text-[10px] text-[#EFF2FB]/60">
                      <span>Inspect Case Study</span>
                      <span>→</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="ring-vignette ring-vignette--left" aria-hidden="true" />
        <div className="ring-vignette ring-vignette--right" aria-hidden="true" />
      </div>

      <div className="ring-badge" aria-hidden="true">
        <span>← Drag me →</span>
      </div>
    </section>
  );
};

import React, { useRef, useEffect, useLayoutEffect, useCallback } from 'react';
import { useReducedMotion } from 'motion/react';

export const EASE_OUT_EXPO: [number, number, number, number] = [0.19, 1, 0.22, 1];
export const EASE_SPRING: [number, number, number, number] = [0.34, 1.56, 0.64, 1];

/**
 * Interactive character-scatter physics hook (kova.me signature):
 * Splits text nodes inside `ref` into inline-block character spans and
 * smoothly repels/tilts characters away from the pointer via requestAnimationFrame.
 */
export function useScatterText(disabled = false) {
  const ref = useRef<HTMLHeadingElement | null>(null);
  const charsRef = useRef<HTMLElement[]>([]);
  const stateRef = useRef<{ dx: number; dy: number; rot: number }[]>([]);
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const rafRef = useRef<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const isDisabled =
    disabled ||
    Boolean(shouldReduceMotion) ||
    (typeof window !== 'undefined' &&
      (window.innerWidth <= 768 || window.matchMedia('(hover: none)').matches));

  useLayoutEffect(() => {
    if (isDisabled) return;

    const el = ref.current;
    if (!el || charsRef.current.length > 0) return;

    const collected: HTMLElement[] = [];

    const splitTextNode = (node: Node) => {
      const raw = node.textContent ?? '';
      if (!raw.replace(/\s/g, '')) return;
      const trimmed = raw.replace(/^\n\s*/g, '').replace(/\n\s*$/g, '');
      if (!trimmed) return;

      const frag = document.createDocumentFragment();
      // Split by word so normal spaces allow line wrapping at word boundaries
      const parts = trimmed.split(/( +)/);
      for (const part of parts) {
        if (!part) continue;
        if (/^ +$/.test(part)) {
          frag.appendChild(document.createTextNode(' '));
          continue;
        }
        const wordSpan = document.createElement('span');
        wordSpan.style.display = 'inline-block';
        wordSpan.style.whiteSpace = 'nowrap';
        for (const ch of part) {
          const span = document.createElement('span');
          span.className = 'scatter-char';
          span.style.display = 'inline-block';
          span.style.willChange = 'transform';
          span.textContent = ch;
          wordSpan.appendChild(span);
          collected.push(span);
        }
        frag.appendChild(wordSpan);
      }
      node.parentNode?.replaceChild(frag, node);
    };

    const walk = (node: Node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        splitTextNode(node);
      } else if (!(node instanceof HTMLElement && node.classList.contains('scatter-char'))) {
        Array.from(node.childNodes).forEach(walk);
      }
    };

    walk(el);
    charsRef.current = collected;
    stateRef.current = collected.map(() => ({ dx: 0, dy: 0, rot: 0 }));
  }, [isDisabled]);

  useEffect(() => {
    if (isDisabled) return;
    const RADIUS = 115;
    const MAX_PUSH = 24;

    const tick = () => {
      const { x, y, active } = pointerRef.current;
      let moving = active;

      charsRef.current.forEach((span, idx) => {
        const s = stateRef.current[idx];
        if (!s) return;

        let targetX = 0;
        let targetY = 0;
        let targetRot = 0;

        if (active) {
          const rect = span.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const vx = cx - x;
          const vy = cy - y;
          const dist = Math.hypot(vx, vy);
          if (dist < RADIUS && dist > 0.001) {
            const strength = 1 - dist / RADIUS;
            targetX = (vx / dist) * strength * MAX_PUSH;
            targetY = (vy / dist) * strength * MAX_PUSH;
            targetRot = -(vx / dist) * strength * 16;
          }
        }

        const lerp = active ? 0.22 : 0.14;
        s.dx += (targetX - s.dx) * lerp;
        s.dy += (targetY - s.dy) * lerp;
        s.rot += (targetRot - s.rot) * lerp;

        if (Math.abs(s.dx) > 0.05 || Math.abs(s.dy) > 0.05 || Math.abs(s.rot) > 0.05) {
          moving = true;
          span.style.transform = `translate3d(${s.dx.toFixed(2)}px, ${s.dy.toFixed(2)}px, 0) rotate(${s.rot.toFixed(2)}deg)`;
        } else if (span.style.transform) {
          s.dx = 0;
          s.dy = 0;
          s.rot = 0;
          span.style.transform = '';
        }
      });

      if (moving) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    const startLoop = () => {
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    const el = ref.current;
    if (!el) return;

    const handleMove = (e: MouseEvent) => {
      pointerRef.current = { x: e.clientX, y: e.clientY, active: true };
      startLoop();
    };

    const handleLeave = () => {
      pointerRef.current.active = false;
      startLoop();
    };

    el.addEventListener('mousemove', handleMove);
    el.addEventListener('mouseleave', handleLeave);

    return () => {
      el.removeEventListener('mousemove', handleMove);
      el.removeEventListener('mouseleave', handleLeave);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isDisabled]);

  const onMouseMove = useCallback((_e: React.MouseEvent) => {}, []);
  const onMouseLeave = useCallback(() => {}, []);

  return { ref, onMouseMove, onMouseLeave };
}

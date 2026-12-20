import { useCallback, useEffect, useRef } from 'react';
import type { RefObject } from 'react';

/** Follow a running demonstration inside its card, never via scrollIntoView. */
export function useInlineFollow(enabled: boolean, origin: RefObject<HTMLElement | null>) {
  const panel = useRef<HTMLElement | null>(null);
  const suspended = useRef(false);
  useEffect(() => {
    if (!enabled) return;
    const surface = origin.current?.closest<HTMLElement>('.mg-highlight-body');
    if (!surface) return;
    panel.current = surface;
    const pause = () => {
      suspended.current = true;
      surface.scrollTo({ top: surface.scrollTop, behavior: 'instant' });
    };
    const onPointer = (event: PointerEvent) => {
      if (event.target === surface && event.pointerType === 'mouse') pause();
    };
    const onKey = (event: KeyboardEvent) => {
      if (!event.defaultPrevented && ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End'].includes(event.key)) pause();
      if (event.key === ' ' && event.target === surface) pause();
    };
    surface.addEventListener('wheel', pause, { passive: true });
    surface.addEventListener('touchmove', pause, { passive: true });
    surface.addEventListener('pointerdown', onPointer);
    surface.addEventListener('keydown', onKey);
    return () => {
      panel.current = null;
      surface.removeEventListener('wheel', pause);
      surface.removeEventListener('touchmove', pause);
      surface.removeEventListener('pointerdown', onPointer);
      surface.removeEventListener('keydown', onKey);
    };
  }, [enabled, origin]);
  const arm = useCallback(() => { suspended.current = false; }, []);
  const follow = useCallback((target?: Element | null) => {
    const surface = panel.current;
    if (!surface || !target || !surface.contains(target) || suspended.current) return;
    const view = surface.getBoundingClientRect();
    const item = target.getBoundingClientRect();
    const gap = 13;
    const difference = item.bottom > view.bottom - gap ? item.bottom - (view.bottom - gap)
      : item.top < view.top + gap ? item.top - (view.top + gap) : 0;
    if (Math.abs(difference) < 2) return;
    surface.scrollTo({ top: surface.scrollTop + difference, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }, []);
  return { arm, follow };
}

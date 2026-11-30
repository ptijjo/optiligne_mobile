import { easeOutProgress, lerpPose, type MapPose } from '@/map/smooth-pose';
import { useEffect, useRef, useState } from 'react';

const DURATION_MS = 480;

/**
 * Lisse position + cap entre deux fixes GPS pour un déplacement fluide sur la carte.
 * Ne recalcule pas le snap : purement cosmétique.
 */
export function useSmoothedPose(
  coordinate: [number, number] | undefined,
  heading: number,
): MapPose | null {
  const [pose, setPose] = useState<MapPose | null>(null);
  const displayRef = useRef<MapPose | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!coordinate) {
      return;
    }
    const target: MapPose = {
      latitude: coordinate[1],
      longitude: coordinate[0],
      heading,
    };
    const from = displayRef.current ?? target;
    if (rafRef.current != null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    const started = Date.now();
    const tick = () => {
      const t = easeOutProgress(Date.now() - started, DURATION_MS);
      const next = lerpPose(from, target, t);
      displayRef.current = next;
      setPose(next);
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current != null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [coordinate?.[0], coordinate?.[1], heading]);

  return pose;
}

import { useState, useEffect, useRef, useCallback } from 'react';

export default function useScrollVelocity() {
  const [velocity, setVelocity] = useState(0);
  const [progress, setProgress] = useState(0);
  const lastScroll = useRef(0);
  const lastTime = useRef(Date.now());
  const rafId = useRef(null);

  const update = useCallback(() => {
    const now = Date.now();
    const currentScroll = window.scrollY;
    const dt = now - lastTime.current;

    if (dt > 0) {
      const v = Math.abs(currentScroll - lastScroll.current) / dt;
      setVelocity((prev) => prev * 0.8 + v * 0.2); // smoothed
    }

    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    setProgress(maxScroll > 0 ? currentScroll / maxScroll : 0);

    lastScroll.current = currentScroll;
    lastTime.current = now;
    rafId.current = requestAnimationFrame(update);
  }, []);

  useEffect(() => {
    rafId.current = requestAnimationFrame(update);
    return () => {
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [update]);

  return { velocity, progress };
}

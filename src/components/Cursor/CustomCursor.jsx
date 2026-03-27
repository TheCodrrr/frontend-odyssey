import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useMousePosition from '../../hooks/useMousePosition';
import './Cursor.css';

const CHAPTER_CURSOR_CONFIG = {
  default: { color: '#00ff88', scale: 1, emoji: null, effect: null },
  error: { color: '#ff4757', scale: 1, emoji: null, effect: 'glitch' },
  night: { color: '#ffb347', scale: 0.8, emoji: null, effect: null },
  heist: { color: '#00ff88', scale: 1, emoji: '👀', effect: null },
  panic: { color: '#ff1744', scale: 1.2, emoji: null, effect: 'shake' },
  reset: { color: '#00ff8866', scale: 0.6, emoji: null, effect: 'fade' },
};

function getCursorConfig(chapter) {
  if (chapter === 3) return CHAPTER_CURSOR_CONFIG.error;
  if (chapter === 4) return CHAPTER_CURSOR_CONFIG.night;
  if (chapter === 7) return CHAPTER_CURSOR_CONFIG.heist;
  if (chapter === 9) return CHAPTER_CURSOR_CONFIG.panic;
  if (chapter === 12) return CHAPTER_CURSOR_CONFIG.reset;
  return CHAPTER_CURSOR_CONFIG.default;
}

export default function CustomCursor({ currentChapter = 0 }) {
  const { position } = useMousePosition();
  const outerRef = useRef(null);
  const innerRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [ripples, setRipples] = useState([]);
  const outerPos = useRef({ x: 0, y: 0 });
  const rafRef = useRef(null);

  const config = getCursorConfig(currentChapter);
  const effectClass = config.effect ? `cursor-effect-${config.effect}` : '';

  // Lerp the outer ring — ALWAYS use direct style.left/top, never CSS animation on transform
  useEffect(() => {
    const animate = () => {
      outerPos.current.x += (position.x - outerPos.current.x) * 0.15;
      outerPos.current.y += (position.y - outerPos.current.y) * 0.15;
      if (outerRef.current) {
        outerRef.current.style.left = `${outerPos.current.x}px`;
        outerRef.current.style.top = `${outerPos.current.y}px`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [position]);

  // Detect hoverable elements
  useEffect(() => {
    const handleMouseOver = (e) => {
      const target = e.target;
      if (target.closest('a, button, [data-hoverable], .interactive')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };
    document.addEventListener('mouseover', handleMouseOver);
    return () => document.removeEventListener('mouseover', handleMouseOver);
  }, []);

  // Click ripple
  const handleClick = useCallback((e) => {
    const id = Date.now();
    setRipples((prev) => [...prev, { id, x: e.clientX, y: e.clientY }]);
    setIsClicking(true);
    setTimeout(() => setIsClicking(false), 150);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 600);
  }, []);

  useEffect(() => {
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, [handleClick]);

  return (
    <>
      {/* Outer Ring — positioned via JS left/top, no CSS transform animation */}
      <div
        ref={outerRef}
        className={`cursor-outer ${isHovering ? 'hovering' : ''} ${isClicking ? 'clicking' : ''}`}
        style={{
          borderColor: config.color,
          width: isHovering ? 60 : 40,
          height: isHovering ? 60 : 40,
          background: isHovering ? `${config.color}22` : 'transparent',
          opacity: config.effect === 'fade' ? 0.4 : 1,
          transform: 'translate(-50%, -50%)',
          // Glitch filter on the outer ring directly
          filter: config.effect === 'glitch' ? undefined : undefined,
          animation: config.effect === 'glitch'
            ? 'cursorGlitchFilter 0.15s infinite'
            : config.effect === 'shake'
            ? 'cursorShake 0.08s infinite'
            : config.effect === 'fade'
            ? 'cursorFade 3s ease-in-out infinite'
            : 'none',
        }}
      />

      {/* Inner Dot */}
      {!config.emoji && (
        <div
          ref={innerRef}
          className="cursor-inner"
          style={{
            left: `${position.x}px`,
            top: `${position.y}px`,
            transform: 'translate(-50%, -50%)',
            background: config.color,
            boxShadow: `0 0 8px ${config.color}`,
            opacity: isHovering ? 0 : 1,
            scale: isClicking ? '1.5' : '1',
            transition: 'opacity 0.2s, scale 0.15s',
          }}
        />
      )}

      {/* Emoji cursor for heist chapter */}
      {config.emoji && (
        <div
          className="cursor-emoji"
          style={{
            left: `${position.x}px`,
            top: `${position.y}px`,
            transform: 'translate(-50%, -50%)',
          }}
        >
          {config.emoji}
        </div>
      )}

      {/* Click Ripples */}
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.div
            key={ripple.id}
            className="cursor-ripple"
            initial={{ scale: 0, opacity: 0.6 }}
            animate={{ scale: 3, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            style={{
              left: ripple.x,
              top: ripple.y,
              borderColor: config.color,
            }}
          />
        ))}
      </AnimatePresence>
    </>
  );
}

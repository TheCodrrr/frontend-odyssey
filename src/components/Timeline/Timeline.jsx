import { useRef, useEffect, useMemo } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './Timeline.css';

const CHAPTERS = [
  { id: 0, title: 'Initialize Developer.exe' },
  { id: 1, title: 'The Ultimate Setup' },
  { id: 2, title: 'Error on Line 47' },
  { id: 3, title: 'Buy One Error, Get Four Free' },
  { id: 4, title: 'The All-Nighter' },
  { id: 5, title: 'The Wrong File' },
  { id: 6, title: 'DSA Arc Initialized' },
  { id: 7, title: 'The Assignment Heist' },
  { id: 8, title: 'Hackathon: 4 Devs, 4 Laptops' },
  { id: 9, title: 'Integration Panic' },
  { id: 10, title: 'Submitted! ...No PPT' },
  { id: 11, title: 'Exam Season' },
  { id: 12, title: 'DSA Memory: Not Found' },
];

export default function Timeline({ currentChapter = 0, progress = 0 }) {
  return (
    <>
      {/* Spine */}
      <div className="timeline-spine" />

      {/* Scroll Progress Bar */}
      <div
        className="scroll-progress"
        style={{ height: `${progress * 100}%` }}
      />

      {/* Chapter nodes */}
      {CHAPTERS.map((ch, i) => (
        <div
          key={ch.id}
          className={`timeline-nav-node ${currentChapter >= ch.id ? 'active' : ''}`}
          style={{ top: `${(i / (CHAPTERS.length - 1)) * 100}%` }}
          title={ch.title}
        >
          <span className="timeline-node-label">
            {String(ch.id).padStart(2, '0')}
          </span>
        </div>
      ))}
    </>
  );
}

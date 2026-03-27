import { useState, useEffect, useCallback } from 'react';

export default function useChapterDetection(totalChapters = 13) {
  const [currentChapter, setCurrentChapter] = useState(0);

  const handleScroll = useCallback(() => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollFraction = docHeight > 0 ? scrollY / docHeight : 0;
    const chapter = Math.min(
      Math.floor(scrollFraction * totalChapters),
      totalChapters - 1
    );
    setCurrentChapter(chapter);
  }, [totalChapters]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return currentChapter;
}

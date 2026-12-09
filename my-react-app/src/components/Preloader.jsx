import { useEffect, useState } from 'react';

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setDone(true), 250);
          return 100;
        }
        return Math.min(prev + Math.floor(Math.random() * 14) + 6, 100);
      });
    }, 55);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`preloader ${done ? 'is-hidden' : ''}`} aria-hidden={done}>
      <div className="preloader-top">
        <span>MANILA // 14.5995° N</span>
        <span>ARCHIVE 2026</span>
      </div>
      <div className="preloader-center">
        <span className="preloader-count">{String(progress).padStart(3, '0')}%</span>
        <div className="preloader-bar">
          <div className="preloader-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>
      <div className="preloader-bottom">
        <span>LOADING INDEX...</span>
      </div>
    </div>
  );
}
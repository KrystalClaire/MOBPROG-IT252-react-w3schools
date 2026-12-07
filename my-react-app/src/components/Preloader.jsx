
import { useEffect, useState } from "react";

const Preloader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const duration = 2300;
    const start = Date.now();
    let frame;

    const update = () => {
      const next = Math.min(
        100,
        Math.round(((Date.now() - start) / duration) * 100)
      );

      setProgress(next);

      if (next < 100) {
        frame = requestAnimationFrame(update);
      } else {
        setRevealed(true);
        window.setTimeout(onComplete, 650);
      }
    };

    frame = requestAnimationFrame(update);

    return () => cancelAnimationFrame(frame);
  }, [onComplete]);

  return (
    <div className={`preloader ${revealed ? "preloader--leaving" : ""}`}>
      <div className="preloader-grain"></div>

      <div className="preloader-center">
        <div className="pixel-mark">
          <span>K</span>
          <span>C</span>
          <span>A</span>
        </div>

        <p className="preloader-kicker">
          A LITTLE WORLD OF MY OWN
        </p>

        <h1 className="preloader-title">
          MY LITTLE SPACE<span>.</span>
        </h1>

        <div className="preloader-progress">
          <div className="progress-track">
            <span style={{ width: `${progress}%` }}></span>
          </div>

          <div className="progress-meta">
            <span>PREPARING YOUR VISIT</span>
            <span>{progress}%</span>
          </div>
        </div>

        <p className="preloader-signature">
          KRYSTAL CLAIRE ALVAREZ <span>♡</span>
        </p>
      </div>

      <span className="preloader-corner preloader-corner--left">
        EST. 2026
      </span>

      <span className="preloader-corner preloader-corner--right">
        PLEASE STAY A WHILE
      </span>
    </div>
  );
};

export default Preloader;

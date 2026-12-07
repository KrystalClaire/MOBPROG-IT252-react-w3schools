
import { useEffect, useRef } from "react";
import "./CursorTrail.css";

function CursorTrail() {
  const trailRefs = useRef([]);

  useEffect(() => {
    const handleMouseMove = (event) => {
      trailRefs.current.forEach((dot) => {
        if (!dot) return;

        dot.style.left = `${event.clientX}px`;
        dot.style.top = `${event.clientY}px`;
        dot.style.opacity = "1";
      });
    };

    const handleMouseLeave = () => {
      trailRefs.current.forEach((dot) => {
        if (dot) dot.style.opacity = "0";
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div className="cursor-trail" aria-hidden="true">
      {[1, 2, 3].map((dot) => (
        <span
          key={dot}
          ref={(element) => {
            trailRefs.current[dot - 1] = element;
          }}
          className={`trail-dot trail-dot-${dot}`}
        />
      ))}
    </div>
  );
}

export default CursorTrail;

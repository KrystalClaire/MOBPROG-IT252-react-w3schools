
import { useEffect, useRef, useState } from "react";
import "./CursorTrail.css";

function CursorTrail() {
  const cursorRef = useRef(null);
  const trailRefs = useRef([]);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const moveCursor = (event) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${event.clientX}px`;
        cursorRef.current.style.top = `${event.clientY}px`;
      }

      trailRefs.current.forEach((dot) => {
        if (!dot) return;
        dot.style.left = `${event.clientX}px`;
        dot.style.top = `${event.clientY}px`;
        dot.style.opacity = "1";
      });
    };

    const handleHover = (event) => {
      const target = event.target;

      setIsHovering(
        Boolean(
          target.closest(
            "a, button, input, textarea, select, [role='button'], .interest-card"
          )
        )
      );
    };

    const handleLeave = () => {
      setIsHovering(false);
      trailRefs.current.forEach((dot) => {
        if (dot) dot.style.opacity = "0";
      });
    };

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseover", handleHover);
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseover", handleHover);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <div className="custom-cursor-wrapper" aria-hidden="true">
      <div
        ref={cursorRef}
        className={`custom-cursor ${isHovering ? "custom-cursor--hover" : ""}`}
      >
        <span className="custom-cursor-center" />
      </div>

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

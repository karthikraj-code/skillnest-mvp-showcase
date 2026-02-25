import { useEffect, useRef, useState, useCallback } from "react";

interface CursorRevealProps {
  children: React.ReactNode;
  darkChildren: React.ReactNode;
}

const CursorReveal = ({ children, darkChildren }: CursorRevealProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: -9999, y: -9999 });
  const rafRef = useRef<number>(0);
  const currentPos = useRef({ x: -9999, y: -9999 });

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top + window.scrollY;
    
    currentPos.current = { x, y };
    
    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(() => {
        setMousePos(currentPos.current);
        rafRef.current = 0;
      });
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    setMousePos({ x: -9999, y: -9999 });
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [handleMouseMove, handleMouseLeave]);

  const isActive = mousePos.x > -9000;
  const radius = 180;

  return (
    <div ref={containerRef} className="relative">
      {/* Light layer (base) */}
      <div className="relative z-10">
        {children}
      </div>

      {/* Dark layer (revealed by cursor) */}
      <div
        className="absolute inset-0 z-20 pointer-events-none dark"
        style={{
          clipPath: isActive
            ? `circle(${radius}px at ${mousePos.x}px ${mousePos.y}px)`
            : `circle(0px at 0px 0px)`,
          transition: isActive ? "clip-path 0.15s ease-out" : "clip-path 0.4s ease-in",
        }}
      >
        {darkChildren}

        {/* Glow ring around the reveal circle */}
        {isActive && (
          <div
            className="fixed pointer-events-none z-30"
            style={{
              left: mousePos.x - radius - 40,
              top: mousePos.y - radius - 40,
              width: (radius + 40) * 2,
              height: (radius + 40) * 2,
              borderRadius: "50%",
              background: "radial-gradient(circle, transparent 55%, hsl(225 73% 57% / 0.15) 70%, hsl(199 89% 48% / 0.08) 85%, transparent 100%)",
              filter: "blur(8px)",
            }}
          />
        )}
      </div>

      {/* Soft blue glow circle that follows cursor */}
      {isActive && (
        <div
          className="absolute pointer-events-none z-30"
          style={{
            left: mousePos.x - radius,
            top: mousePos.y - radius,
            width: radius * 2,
            height: radius * 2,
            borderRadius: "50%",
            boxShadow: "0 0 80px 20px hsl(225 73% 57% / 0.2), 0 0 120px 40px hsl(199 89% 48% / 0.1)",
            border: "1px solid hsl(225 73% 57% / 0.15)",
            transition: "left 0.15s ease-out, top 0.15s ease-out",
          }}
        />
      )}
    </div>
  );
};

export default CursorReveal;

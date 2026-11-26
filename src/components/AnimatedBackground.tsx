"use client";

import { useEffect, useState } from "react";

export default function AnimatedBackground() {
  const [pos, setPos] = useState({ x: -500, y: -500 });

  useEffect(() => {
    const handler = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="grid-pattern absolute inset-0 opacity-60 dark:opacity-40" />

      {/* Orbe accent (vert) */}
      <div
        className="orb"
        style={{
          width: "460px",
          height: "460px",
          top: "5%",
          left: "-10%",
          background:
            "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
          opacity: "var(--orb-opacity-1)",
          animation: "float-slow 22s ease-in-out infinite",
        }}
      />

      {/* Orbe accent (vert) bas droite */}
      <div
        className="orb"
        style={{
          width: "540px",
          height: "540px",
          top: "55%",
          right: "-12%",
          background:
            "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
          opacity: "var(--orb-opacity-2)",
          animation: "float-slower 28s ease-in-out infinite",
        }}
      />

      {/* Orbe secondaire (ambre) bas centre — ajoute de la couleur */}
      <div
        className="orb"
        style={{
          width: "380px",
          height: "380px",
          bottom: "8%",
          left: "30%",
          background:
            "radial-gradient(circle, var(--secondary) 0%, transparent 70%)",
          opacity: "var(--orb-opacity-3)",
          animation: "float-slow 32s ease-in-out infinite",
        }}
      />

      {/* Halo curseur */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(600px circle at ${pos.x}px ${pos.y}px, color-mix(in srgb, var(--accent) 10%, transparent), transparent 60%)`,
          transition: "background 0.15s ease-out",
        }}
      />
    </div>
  );
}
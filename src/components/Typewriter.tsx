"use client";

import { useEffect, useState } from "react";

export default function Typewriter({
  text,
  speed = 60,
  onDone,
}: {
  text: string;
  speed?: number;
  onDone?: () => void;
}) {
  const [typed, setTyped] = useState("");

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      index += 1;
      setTyped(text.slice(0, index));
      if (index >= text.length) {
        clearInterval(interval);
        onDone?.();
      }
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed, onDone]);

  return (
    <span>
      {typed}
      <span className="cursor-blink text-accent">▍</span>
    </span>
  );
}
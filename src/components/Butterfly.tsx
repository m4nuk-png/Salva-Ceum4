"use client";
import { useId, useState } from "react";
import "./Butterfly.css";

export type Mood = "idle" | "listening" | "thinking" | "happy" | "sad";

const SPARKS = [[-60, -50], [55, -60], [-75, 10], [70, 15], [-30, -80], [28, -85]];

function Wings({ fill }: { fill: string }) {
  const side = (
    <>
      <path d="M101 80 C112 46 142 20 176 28 C186 52 164 80 104 92 Z" fill={fill} />
      <path d="M103 90 C136 90 160 106 152 134 C136 142 112 122 103 98 Z" fill={fill} stroke="#e8f1ff" strokeOpacity=".75" strokeWidth="2.5" />
      <path d="M106 80 C124 56 146 42 168 34 M108 86 C130 74 152 62 172 44 M110 96 C130 100 144 110 148 126" fill="none" stroke="#e8f1ff" strokeOpacity=".4" strokeWidth="1.4" />
    </>
  );
  return (
    <>
      <g>{side}</g>
      <g transform="matrix(-1 0 0 1 200 0)">{side}</g>
    </>
  );
}

export default function Butterfly({ mood = "idle", size = 64, className = "" }: { mood?: Mood; size?: number; className?: string }) {
  const id = useId().replace(/:/g, "");
  const [pop, setPop] = useState(false);
  const m = pop ? "happy" : mood;

  return (
    <svg
      className={`bf ${className}`}
      data-mood={m}
      width={size}
      height={size * 0.8}
      viewBox="0 0 200 160"
      role="img"
      aria-label="Ceuminha"
      onClick={() => { setPop(true); setTimeout(() => setPop(false), 1600); }}
    >
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c4dcff" />
          <stop offset=".55" stopColor="#5b92e8" />
          <stop offset="1" stopColor="#2b3fc0" />
        </linearGradient>
        <filter id={`${id}b`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>
      <g className="float">
        <g className="wings aura" filter={`url(#${id}b)`}><Wings fill="#4a6cf0" /></g>
        <g className="wings main"><Wings fill={`url(#${id}g)`} /></g>
        <path d="M100 62 C104 70 104 100 100 120 C96 100 96 70 100 62Z" fill="#f2f7ff" />
        <path d="M98 64 C92 52 88 48 84 46 M102 64 C108 52 112 48 116 46" fill="none" stroke="#dbe8ff" strokeWidth="1.5" strokeLinecap="round" />
        <path className="star" d="M100 12 L103.5 26 L117 29 L103.5 32 L100 46 L96.5 32 L83 29 L96.5 26 Z" fill="#fff" />
        <g className="sparks">
          {SPARKS.map(([x, y], i) => (
            <circle key={i} className="spark" cx="100" cy="80" r="2.8" fill="#d6e7ff"
              style={{ "--dx": `${x}px`, "--dy": `${y}px`, animationDelay: `${i * 60}ms` } as React.CSSProperties} />
          ))}
        </g>
      </g>
    </svg>
  );
}

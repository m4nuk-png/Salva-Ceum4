"use client";
import { useId, useState } from "react";
import "./Butterfly.css";

export type Mood = "idle" | "listening" | "thinking" | "happy" | "sad";

const SPARKS = [[-60, -50], [55, -60], [-75, 10], [70, 15], [-30, -80], [28, -85]];

/**
 * Asas volumosas ("boludas") desenhadas de forma simétrica EXPLÍCITA —
 * cada lado tem seu próprio path, espelhado na mão com x -> 200-x.
 *
 * Importante: NÃO usar <g transform="matrix(-1 0 0 1 200 0)"> para espelhar.
 * O CSS das animações altera o transform-box e o espelhamento passaria a
 * acontecer em torno do centro da própria asa, deslocando-a.
 */
function Wings({ fore, hind }: { fore: string; hind: string }) {
  return (
    <>
      {/* asas posteriores — lobos arredondados */}
      <path d="M100 102 C124 102 144 116 143 134 C142 152 123 160 109 151 C101 146 100 131 100 117 Z" fill={hind} />
      <path d="M100 102 C76 102 56 116 57 134 C58 152 77 160 91 151 C99 146 100 131 100 117 Z" fill={hind} />
      {/* asas anteriores — lobos grandes, inclinados para cima */}
      <path d="M100 66 C112 30 150 18 172 36 C192 54 172 92 138 102 C120 107 103 99 100 88 Z" fill={fore} />
      <path d="M100 66 C88 30 50 18 28 36 C8 54 28 92 62 102 C80 107 97 99 100 88 Z" fill={fore} />
    </>
  );
}

export default function Butterfly({
  mood = "idle",
  size = 64,
  className = "",
}: {
  mood?: Mood;
  size?: number;
  className?: string;
}) {
  const id = useId().replace(/:/g, "");
  const [pop, setPop] = useState(false);
  const m = pop ? "happy" : mood;

  return (
    <svg
      className={`bf ${className}`}
      data-mood={m}
      width={size}
      height={size * 0.87}
      viewBox="0 0 200 174"
      role="img"
      aria-label="Ceuminha"
      onClick={() => {
        setPop(true);
        setTimeout(() => setPop(false), 1600);
      }}
    >
      <defs>
        {/* asas anteriores: núcleo claro -> azul elétrico (mesma lógica dos blobs) */}
        <radialGradient id={`${id}g`} cx=".35" cy=".28" r=".9">
          <stop offset="0" stopColor="#dbeaff" />
          <stop offset=".38" stopColor="#5b8df0" />
          <stop offset="1" stopColor="#1b3be0" />
        </radialGradient>
        {/* asas posteriores: um tom mais profundo, dão volume */}
        <radialGradient id={`${id}h`} cx=".4" cy=".22" r=".95">
          <stop offset="0" stopColor="#86b7f6" />
          <stop offset="1" stopColor="#1430b8" />
        </radialGradient>
        <filter id={`${id}b`} x="-45%" y="-45%" width="190%" height="190%">
          <feGaussianBlur stdDeviation="11" />
        </filter>
      </defs>

      <g className="float">
        {/* halo difuso — a borboleta "acende" o fundo preto */}
        <g className="wings aura" filter={`url(#${id}b)`}>
          <Wings fore="#1b3be0" hind="#1b3be0" />
        </g>

        <g className="wings main">
          <Wings fore={`url(#${id}g)`} hind={`url(#${id}h)`} />
        </g>

        {/* corpo */}
        <path d="M100 56 C105 70 105 118 100 144 C95 118 95 70 100 56 Z" fill="#fafafa" />
        {/* antenas */}
        <path
          d="M98 58 C90 42 84 32 75 25 M102 58 C110 42 116 32 125 25"
          fill="none"
          stroke="#cfe4ff"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* brilho */}
        <path
          className="star"
          d="M100 0 L103.5 11 L114 15 L103.5 19 L100 30 L96.5 19 L86 15 L96.5 11 Z"
          fill="#fff"
        />

        <g className="sparks">
          {SPARKS.map(([x, y], i) => (
            <circle
              key={i}
              className="spark"
              cx="100"
              cy="98"
              r="2.8"
              fill="#cfe4ff"
              style={
                {
                  "--dx": `${x}px`,
                  "--dy": `${y}px`,
                  animationDelay: `${i * 60}ms`,
                } as React.CSSProperties
              }
            />
          ))}
        </g>
      </g>
    </svg>
  );
}

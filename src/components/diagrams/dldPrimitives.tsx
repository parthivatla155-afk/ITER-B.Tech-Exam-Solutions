import React from 'react';

interface SvgFrameProps {
  title: string;
  caption?: string;
  width: number;
  height: number;
  children: React.ReactNode;
}

export function SvgFrame({ title, caption, width, height, children }: SvgFrameProps) {
  return (
    <figure className="mt-3 overflow-hidden rounded-md border border-slate-200 bg-white">
      <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-3 py-1.5">
        <span className="font-sans text-[11px] font-semibold uppercase tracking-wide text-slate-600">
          {title}
        </span>
      </div>
      <div className="overflow-x-auto px-3 py-3">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="mx-auto block h-auto max-w-full"
          style={{ minWidth: Math.min(width, 460) }}
          role="img"
          aria-label={title}
        >
          <defs>
            <marker
              id="diag-arrow"
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155" />
            </marker>
            <marker
              id="diag-arrow-blue"
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8" />
            </marker>
            <marker
              id="diag-arrow-red"
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626" />
            </marker>
            <marker
              id="diag-arrow-green"
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
            </marker>
          </defs>
          {children}
        </svg>
      </div>
      {caption && (
        <figcaption className="border-t border-slate-100 bg-slate-50/50 px-3 py-1.5 font-sans text-[11px] text-slate-500">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

interface GateProps {
  x: number;
  y: number;
  label?: string;
  size?: 'sm' | 'md';
}

export function AndGate({ x, y, label, size = 'md' }: GateProps) {
  const s = size === 'sm' ? 0.8 : 1;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <path
        d="M 0 -16 L 18 -16 A 16 16 0 0 1 18 16 L 0 16 Z"
        fill="#f8fafc"
        stroke="#0f172a"
        strokeWidth="1.6"
      />
      {label && (
        <text
          x="13"
          y="3.5"
          textAnchor="middle"
          fontSize="9"
          fontFamily="IBM Plex Mono, monospace"
          fill="#334155"
        >
          {label}
        </text>
      )}
    </g>
  );
}

export function NandGate({ x, y, label, size = 'md' }: GateProps) {
  const s = size === 'sm' ? 0.8 : 1;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <path
        d="M 0 -16 L 18 -16 A 16 16 0 0 1 18 16 L 0 16 Z"
        fill="#eff6ff"
        stroke="#1e3a8a"
        strokeWidth="1.6"
      />
      <circle cx="38" cy="0" r="4" fill="#ffffff" stroke="#1e3a8a" strokeWidth="1.6" />
      {label && (
        <text
          x="14"
          y="3.5"
          textAnchor="middle"
          fontSize="9"
          fontFamily="IBM Plex Mono, monospace"
          fill="#1e3a8a"
        >
          {label}
        </text>
      )}
    </g>
  );
}

export function OrGate({ x, y, label, size = 'md' }: GateProps) {
  const s = size === 'sm' ? 0.8 : 1;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <path
        d="M -2 -16 Q 6 0 -2 16 L 14 16 Q 28 15 36 0 Q 28 -15 14 -16 Z"
        fill="#f8fafc"
        stroke="#0f172a"
        strokeWidth="1.6"
      />
      {label && (
        <text
          x="16"
          y="3.5"
          textAnchor="middle"
          fontSize="9"
          fontFamily="IBM Plex Mono, monospace"
          fill="#334155"
        >
          {label}
        </text>
      )}
    </g>
  );
}

export function NorGate({ x, y, label, size = 'md' }: GateProps) {
  const s = size === 'sm' ? 0.8 : 1;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <path
        d="M -2 -16 Q 6 0 -2 16 L 14 16 Q 28 15 36 0 Q 28 -15 14 -16 Z"
        fill="#fef2f2"
        stroke="#991b1b"
        strokeWidth="1.6"
      />
      <circle cx="40" cy="0" r="4" fill="#ffffff" stroke="#991b1b" strokeWidth="1.6" />
      {label && (
        <text
          x="15"
          y="3.5"
          textAnchor="middle"
          fontSize="9"
          fontFamily="IBM Plex Mono, monospace"
          fill="#991b1b"
        >
          {label}
        </text>
      )}
    </g>
  );
}

export function XorGate({ x, y, size = 'md' }: GateProps) {
  const s = size === 'sm' ? 0.8 : 1;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <path
        d="M -7 -16 Q 1 0 -7 16"
        fill="none"
        stroke="#0f172a"
        strokeWidth="1.6"
      />
      <path
        d="M -2 -16 Q 6 0 -2 16 L 14 16 Q 28 15 36 0 Q 28 -15 14 -16 Z"
        fill="#f0fdf4"
        stroke="#166534"
        strokeWidth="1.6"
      />
    </g>
  );
}

export function XnorGate({ x, y, size = 'md' }: GateProps) {
  const s = size === 'sm' ? 0.8 : 1;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <path d="M -7 -16 Q 1 0 -7 16" fill="none" stroke="#166534" strokeWidth="1.6" />
      <path
        d="M -2 -16 Q 6 0 -2 16 L 14 16 Q 28 15 36 0 Q 28 -15 14 -16 Z"
        fill="#f0fdf4"
        stroke="#166534"
        strokeWidth="1.6"
      />
      <circle cx="40" cy="0" r="4" fill="#ffffff" stroke="#166534" strokeWidth="1.6" />
    </g>
  );
}

export function NotGate({ x, y, size = 'md' }: GateProps) {
  const s = size === 'sm' ? 0.8 : 1;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <polygon
        points="0,-10 18,0 0,10"
        fill="#f8fafc"
        stroke="#0f172a"
        strokeWidth="1.5"
      />
      <circle cx="22" cy="0" r="3.5" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
    </g>
  );
}

interface FlipFlopBoxProps {
  x: number;
  y: number;
  w?: number;
  h?: number;
  title: string;
  leftTop: string;
  leftMid?: string;
  leftBot?: string;
  rightTop?: string;
  rightBot?: string;
  negEdge?: boolean;
}

export function FlipFlopBox({
  x,
  y,
  w = 64,
  h = 74,
  title,
  leftTop,
  leftMid,
  leftBot,
  rightTop = 'Q',
  rightBot = "Q'",
  negEdge = false,
}: FlipFlopBoxProps) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect
        x={0}
        y={0}
        width={w}
        height={h}
        rx={4}
        fill="#f8fafc"
        stroke="#0f172a"
        strokeWidth="1.6"
      />
      <text
        x={w / 2}
        y={14}
        textAnchor="middle"
        fontSize="9.5"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fill="#1d4ed8"
      >
        {title}
      </text>
      <text
        x={8}
        y={28}
        fontSize="10"
        fontWeight="600"
        fontFamily="IBM Plex Mono, monospace"
        fill="#0f172a"
      >
        {leftTop}
      </text>
      {leftMid && (
        <text
          x={12}
          y={h / 2 + 4}
          fontSize="9"
          fontFamily="IBM Plex Mono, monospace"
          fill="#475569"
        >
          {leftMid}
        </text>
      )}
      {leftBot && (
        <text
          x={8}
          y={h - 10}
          fontSize="10"
          fontWeight="600"
          fontFamily="IBM Plex Mono, monospace"
          fill="#0f172a"
        >
          {leftBot}
        </text>
      )}
      {/* Clock triangle */}
      <path
        d={`M 0 ${h / 2 - 5} L 8 ${h / 2} L 0 ${h / 2 + 5}`}
        fill="none"
        stroke="#0f172a"
        strokeWidth="1.3"
      />
      {negEdge && (
        <circle
          cx={-4}
          cy={h / 2}
          r={3.5}
          fill="#ffffff"
          stroke="#dc2626"
          strokeWidth="1.5"
        />
      )}
      <text
        x={w - 8}
        y={28}
        textAnchor="end"
        fontSize="10"
        fontWeight="600"
        fontFamily="IBM Plex Mono, monospace"
        fill="#0f172a"
      >
        {rightTop}
      </text>
      {rightBot && (
        <text
          x={w - 8}
          y={h - 10}
          textAnchor="end"
          fontSize="10"
          fontWeight="600"
          fontFamily="IBM Plex Mono, monospace"
          fill="#475569"
        >
          {rightBot}
        </text>
      )}
    </g>
  );
}

interface WaveformTrackProps {
  label: string;
  bits: number[];
  xStart: number;
  yBase: number;
  stepW: number;
  amp?: number;
  color?: string;
}

export function WaveformTrack({
  label,
  bits,
  xStart,
  yBase,
  stepW,
  amp = 22,
  color = '#1d4ed8',
}: WaveformTrackProps) {
  let d = '';
  bits.forEach((b, i) => {
    const x = xStart + i * stepW;
    const y = b ? yBase - amp : yBase;
    if (i === 0) {
      d += `M ${x} ${y}`;
    } else {
      const prevY = bits[i - 1] ? yBase - amp : yBase;
      if (prevY !== y) d += ` L ${x} ${y}`;
    }
    d += ` L ${x + stepW} ${y}`;
  });

  return (
    <g>
      <text
        x={xStart - 12}
        y={yBase - amp / 2 + 4}
        textAnchor="end"
        fontSize="11"
        fontWeight="600"
        fontFamily="IBM Plex Mono, monospace"
        fill="#0f172a"
      >
        {label}
      </text>
      <line
        x1={xStart}
        y1={yBase}
        x2={xStart + bits.length * stepW}
        y2={yBase}
        stroke="#e2e8f0"
        strokeWidth="1"
      />
      <path d={d} fill="none" stroke={color} strokeWidth="2.1" strokeLinejoin="miter" />
    </g>
  );
}

export function Dot({ x, y, color = '#0f172a' }: { x: number; y: number; color?: string }) {
  return <circle cx={x} cy={y} r="2.7" fill={color} />;
}

export function WireLabel({
  x,
  y,
  text,
  anchor = 'middle',
  color = '#0f172a',
  size = 11,
  weight = 600,
}: {
  x: number;
  y: number;
  text: string;
  anchor?: 'start' | 'middle' | 'end';
  color?: string;
  size?: number;
  weight?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontSize={size}
      fontWeight={weight}
      fontFamily="IBM Plex Mono, monospace"
      fill={color}
    >
      {text}
    </text>
  );
}

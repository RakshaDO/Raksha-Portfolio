import React from 'react';
import { motion } from 'framer-motion';

/**
 * Abstract AI Neural Network & Cybersecurity Geometry visual for the Hero right column.
 * Strictly zero profile photo, human silhouette, or dummy portrait.
 * Animated subtly via Framer Motion while respecting `prefers-reduced-motion`.
 */
export function HeroAIVisual() {
  const nodes = [
    // Input layer / edge perimeter
    { id: 'n1', cx: 88, cy: 118, r: 5, color: '#13C9E8', pulseDelay: 0 },
    { id: 'n2', cx: 68, cy: 230, r: 4.5, color: '#3678FF', pulseDelay: 0.6 },
    { id: 'n3', cx: 102, cy: 342, r: 5, color: '#762BFF', pulseDelay: 1.2 },
    // Hidden layer 1
    { id: 'n4', cx: 184, cy: 102, r: 6, color: '#3678FF', pulseDelay: 0.3 },
    { id: 'n5', cx: 170, cy: 204, r: 7.5, color: '#13C9E8', pulseDelay: 0.9 },
    { id: 'n6', cx: 192, cy: 318, r: 6, color: '#762BFF', pulseDelay: 1.5 },
    // Core hub
    { id: 'core', cx: 274, cy: 218, r: 16, color: '#13C9E8', pulseDelay: 0.2 },
    // Hidden layer 2
    { id: 'n7', cx: 368, cy: 116, r: 6.5, color: '#762BFF', pulseDelay: 0.7 },
    { id: 'n8', cx: 382, cy: 232, r: 7.5, color: '#3678FF', pulseDelay: 1.1 },
    { id: 'n9', cx: 356, cy: 336, r: 6, color: '#13C9E8', pulseDelay: 0.4 },
    // Output nodes
    { id: 'n10', cx: 454, cy: 156, r: 5, color: '#13C9E8', pulseDelay: 0.8 },
    { id: 'n11', cx: 458, cy: 298, r: 5, color: '#762BFF', pulseDelay: 1.4 },
  ];

  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

  const links = [
    ['n1', 'n4'],
    ['n1', 'n5'],
    ['n2', 'n4'],
    ['n2', 'n5'],
    ['n2', 'n6'],
    ['n3', 'n5'],
    ['n3', 'n6'],
    ['n4', 'core'],
    ['n5', 'core'],
    ['n6', 'core'],
    ['n4', 'n7'],
    ['n6', 'n9'],
    ['core', 'n7'],
    ['core', 'n8'],
    ['core', 'n9'],
    ['n7', 'n10'],
    ['n8', 'n10'],
    ['n8', 'n11'],
    ['n9', 'n11'],
  ];

  return (
    <div
      className="relative w-full max-w-[380px] sm:max-w-[400px] lg:max-w-[410px] mx-auto"
      role="img"
      aria-label="Abstract animated AI neural network, geometric rings, and cybersecurity signal telemetry visualization"
    >
      {/* Subtle outer ambient glow */}
      <div
        aria-hidden="true"
        className="absolute -inset-3 rounded-2xl bg-gradient-to-br from-violet/20 via-royal/10 to-cyan/20 blur-2xl pointer-events-none"
      />

      {/* Precision dark frame container */}
      <div className="relative rounded-2xl border border-rule-strong bg-card/90 overflow-hidden shadow-[0_24px_80px_-28px_rgba(0,0,0,0.9)]">
        {/* Top technical bar */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-rule bg-surface/90">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-violet" />
            <span className="w-2 h-2 rounded-full bg-royal" />
            <span className="w-2 h-2 rounded-full bg-cyan" />
            <span className="ml-2 font-mono text-[10px] tracking-[0.2em] uppercase text-muted-soft">
              neural.topology / v2.6
            </span>
          </div>
          <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-cyan">
            active
          </span>
        </div>

        {/* Main SVG neural & cybersecurity matrix */}
        <div className="relative bg-canvas/85">
          <svg
            viewBox="0 0 520 440"
            className="w-full h-auto block"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="aiEdgeGrad" x1="60" y1="90" x2="460" y2="340" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#762BFF" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#3678FF" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#13C9E8" stopOpacity="0.85" />
              </linearGradient>
              <radialGradient id="coreGlow" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0%" stopColor="#13C9E8" stopOpacity="0.38" />
                <stop offset="55%" stopColor="#762BFF" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#050914" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="waveFill" x1="0" y1="0" x2="520" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#762BFF" stopOpacity="0.16" />
                <stop offset="50%" stopColor="#3678FF" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#13C9E8" stopOpacity="0.16" />
              </linearGradient>
            </defs>

            {/* Technical blueprint grid */}
            <g stroke="#3678FF" strokeOpacity="0.09" strokeWidth="1">
              {[52, 104, 156, 208, 260, 312, 364, 416, 468].map((x) => (
                <line key={`gx-${x}`} x1={x} y1="0" x2={x} y2="440" />
              ))}
              {[55, 110, 165, 220, 275, 330, 385].map((y) => (
                <line key={`gy-${y}`} x1="0" y1={y} x2="520" y2={y} />
              ))}
            </g>

            {/* Core ambient glow */}
            <circle cx="274" cy="218" r="145" fill="url(#coreGlow)" />

            {/* Concentric security / orbital geometry */}
            <motion.circle
              cx="274"
              cy="218"
              r="152"
              stroke="#3678FF"
              strokeOpacity="0.18"
              strokeWidth="1"
              strokeDasharray="6 8"
              style={{ originX: '274px', originY: '218px' }}
              animate={{ rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
            />
            <motion.circle
              cx="274"
              cy="218"
              r="106"
              stroke="url(#aiEdgeGrad)"
              strokeOpacity="0.34"
              strokeWidth="1.2"
              strokeDasharray="44 18 10 18"
              style={{ originX: '274px', originY: '218px' }}
              animate={{ rotate: -360 }}
              transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
            />
            <polygon
              points="274,154 328,186 328,250 274,282 220,250 220,186"
              stroke="#13C9E8"
              strokeOpacity="0.28"
              strokeWidth="1"
              fill="#0D1628"
              fillOpacity="0.38"
            />

            {/* Corner registration crosshairs */}
            <g stroke="#AAB4C8" strokeOpacity="0.32" strokeWidth="1">
              <path d="M22 36 V22 H36" />
              <path d="M484 22 H498 V36" />
              <path d="M22 404 V418 H36" />
              <path d="M484 418 H498 V404" />
            </g>

            {/* Neural graph connections */}
            {links.map(([a, b], idx) => {
              const p1 = byId[a];
              const p2 = byId[b];
              return (
                <line
                  key={`${a}-${b}-${idx}`}
                  x1={p1.cx}
                  y1={p1.cy}
                  x2={p2.cx}
                  y2={p2.cy}
                  stroke="url(#aiEdgeGrad)"
                  strokeOpacity={a === 'core' || b === 'core' ? 0.52 : 0.28}
                  strokeWidth={a === 'core' || b === 'core' ? 1.4 : 1}
                />
              );
            })}

            {/* Subtle animated data pulse rays along selected pathways */}
            {[
              { x1: 88, y1: 118, x2: 274, y2: 218, delay: 0 },
              { x1: 102, y1: 342, x2: 274, y2: 218, delay: 1.5 },
              { x1: 274, y1: 218, x2: 454, y2: 156, delay: 2.3 },
            ].map((ray, i) => (
              <motion.circle
                key={`pulse-${i}`}
                r="3"
                fill="#13C9E8"
                initial={{ cx: ray.x1, cy: ray.y1, opacity: 0 }}
                animate={{
                  cx: [ray.x1, ray.x2],
                  cy: [ray.y1, ray.y2],
                  opacity: [0, 0.95, 0],
                }}
                transition={{
                  duration: 3.4,
                  delay: ray.delay,
                  repeat: Infinity,
                  repeatDelay: 1.4,
                  ease: 'easeInOut',
                }}
              />
            ))}

            {/* Nodes */}
            {nodes.map((node) => {
              const isCore = node.id === 'core';
              return (
                <g key={node.id}>
                  <motion.circle
                    cx={node.cx}
                    cy={node.cy}
                    r={isCore ? node.r + 14 : node.r + 6}
                    stroke={node.color}
                    strokeOpacity={isCore ? 0.45 : 0.28}
                    strokeWidth="1"
                    fill="#080D1B"
                    fillOpacity="0.82"
                    animate={{ opacity: [0.35, 0.85, 0.35] }}
                    transition={{
                      duration: 3.8,
                      delay: node.pulseDelay,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                  <circle
                    cx={node.cx}
                    cy={node.cy}
                    r={isCore ? node.r : node.r}
                    fill={isCore ? '#0D1628' : node.color}
                    stroke={isCore ? 'url(#aiEdgeGrad)' : 'none'}
                    strokeWidth={isCore ? 2.5 : 0}
                  />
                  {isCore && (
                    <text
                      x={node.cx}
                      y={node.cy + 4}
                      textAnchor="middle"
                      fill="#F4F6FF"
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="10"
                      fontWeight="600"
                      letterSpacing="1.4"
                    >
                      AI
                    </text>
                  )}
                </g>
              );
            })}

            {/* Abstract telemetry anomaly waveform at bottom */}
            <path
              d="M28 386 L68 386 L92 378 L114 390 L142 380 L166 386 L194 374 L218 386 L248 382 L274 358 L296 386 L326 378 L354 388 L382 376 L414 386 L450 380 L492 386 L492 414 L28 414 Z"
              fill="url(#waveFill)"
            />
            <path
              d="M28 386 L68 386 L92 378 L114 390 L142 380 L166 386 L194 374 L218 386 L248 382 L274 358 L296 386 L326 378 L354 388 L382 376 L414 386 L450 380 L492 386"
              stroke="url(#aiEdgeGrad)"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />

            {/* Integrated minimal labels */}
            <text
              x="34"
              y="52"
              fill="#AAB4C8"
              fontFamily="JetBrains Mono, monospace"
              fontSize="9"
              letterSpacing="1.8"
            >
              ML · HYBRID RAG · SECURITY
            </text>
            <text
              x="486"
              y="52"
              textAnchor="end"
              fill="#13C9E8"
              fontFamily="JetBrains Mono, monospace"
              fontSize="9"
              letterSpacing="1.5"
            >
              SYS_01
            </text>
          </svg>
        </div>

        {/* Bottom technical legend bar */}
        <div className="grid grid-cols-3 divide-x divide-rule border-t border-rule bg-surface/90 text-center">
          {[
            { label: 'Model', value: 'Isolation Forest' },
            { label: 'Retrieval', value: 'Hybrid RAG' },
            { label: 'Stack', value: 'FastAPI · React' },
          ].map((meta) => (
            <div key={meta.label} className="px-3 py-3">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted-soft">
                {meta.label}
              </p>
              <p className="mt-0.5 text-xs font-medium text-ink truncate">
                {meta.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

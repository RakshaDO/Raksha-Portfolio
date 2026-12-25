import React from 'react';

/**
 * Project-specific dark navy AI developer SVG plates.
 * Palette: Canvas #050914 | Surface #080D1B | Card #0D1628
 *          Purple #762BFF | Blue #3678FF    | Cyan #13C9E8
 *          Ink #F4F6FF    | Muted #AAB4C8
 */

export function InsiderThreatIllustration({ className = '' }) {
  return (
    <div
      className={`relative w-full aspect-[16/11] rounded-xl bg-[#050914] border border-rule-strong overflow-hidden ${className}`}
      role="img"
      aria-label="Cybersecurity behavioural intelligence illustration showing employee activity baselines, anomaly deviation spike, and role-based telemetry ledger"
    >
      <svg
        viewBox="0 0 640 440"
        className="w-full h-full block"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="itLine" x1="210" y1="120" x2="600" y2="280" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#762BFF" />
            <stop offset="50%" stopColor="#3678FF" />
            <stop offset="100%" stopColor="#13C9E8" />
          </linearGradient>
          <radialGradient id="itAlert" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#762BFF" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#050914" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="640" height="440" fill="#060B18" />
        <rect x="0" y="0" width="188" height="440" fill="#0A1224" />

        {/* Technical blueprint grid */}
        <g stroke="#3678FF" strokeOpacity="0.08" strokeWidth="1">
          {[64, 128, 192, 256, 320, 384, 448, 512, 576].map((x) => (
            <line key={`vx-${x}`} x1={x} y1="0" x2={x} y2="440" />
          ))}
          {[55, 110, 165, 220, 275, 330, 385].map((y) => (
            <line key={`hy-${y}`} x1="0" y1={y} x2="640" y2={y} />
          ))}
        </g>

        <rect x="24" y="24" width="592" height="392" rx="6" stroke="#AAB4C8" strokeOpacity="0.16" />
        <line x1="188" y1="24" x2="188" y2="416" stroke="#AAB4C8" strokeOpacity="0.16" />
        <line x1="24" y1="68" x2="616" y2="68" stroke="#AAB4C8" strokeOpacity="0.16" />

        <circle cx="44" cy="46" r="4" fill="#13C9E8" />
        <text
          x="58"
          y="50"
          fill="#F4F6FF"
          fontFamily="JetBrains Mono, monospace"
          fontSize="9.5"
          letterSpacing="1.6"
        >
          BEHAVIOURAL BASELINE MATRIX
        </text>
        <text
          x="598"
          y="50"
          textAnchor="end"
          fill="#13C9E8"
          fontFamily="JetBrains Mono, monospace"
          fontSize="9"
          letterSpacing="1.5"
        >
          ISOLATION FOREST · 01
        </text>

        <text
          x="42"
          y="102"
          fill="#762BFF"
          fontFamily="JetBrains Mono, monospace"
          fontSize="8.5"
          letterSpacing="1.8"
        >
          TELEMETRY
        </text>
        {[
          { label: 'LOGIN PATTERN', y: 132, w: 96, active: false },
          { label: 'RESOURCE ACCESS', y: 178, w: 112, active: false },
          { label: 'DATA TRANSFER', y: 224, w: 126, active: true },
          { label: 'DEVICE USAGE', y: 270, w: 78, active: false },
          { label: 'APP USAGE', y: 316, w: 88, active: false },
        ].map((row) => (
          <g key={row.label}>
            <text
              x="42"
              y={row.y}
              fill={row.active ? '#F4F6FF' : '#AAB4C8'}
              fontFamily="JetBrains Mono, monospace"
              fontSize="8"
              letterSpacing="1.1"
            >
              {row.label}
            </text>
            <rect x="42" y={row.y + 10} width="126" height="3.5" rx="2" fill="#1A2640" />
            <rect
              x="42"
              y={row.y + 10}
              width={row.w}
              height="3.5"
              rx="2"
              fill={row.active ? 'url(#itLine)' : '#3678FF'}
              fillOpacity={row.active ? 1 : 0.45}
            />
          </g>
        ))}

        <line x1="42" y1="358" x2="168" y2="358" stroke="#AAB4C8" strokeOpacity="0.16" />
        <text
          x="42"
          y="378"
          fill="#7C88A1"
          fontFamily="JetBrains Mono, monospace"
          fontSize="8"
          letterSpacing="1.4"
        >
          RBAC TIERS
        </text>
        <g transform="translate(42, 390)">
          {[0, 32, 64, 96].map((offset, idx) => (
            <rect
              key={offset}
              x={offset}
              y="0"
              width="24"
              height="10"
              rx="2"
              stroke="#AAB4C8"
              strokeOpacity="0.28"
              fill={idx === 2 ? '#762BFF' : idx === 0 ? '#13C9E8' : '#0D1628'}
              fillOpacity={idx === 2 || idx === 0 ? 0.85 : 1}
            />
          ))}
        </g>

        {/* Anomaly region glow */}
        <circle cx="462" cy="126" r="80" fill="url(#itAlert)" />

        {/* Baseline band */}
        <path
          d="M214 252 C260 244, 300 226, 344 234 C386 242, 412 228, 444 230 C486 232, 520 218, 594 226 L594 282 C520 278, 486 294, 444 288 C412 284, 386 298, 344 290 C300 282, 260 296, 214 292 Z"
          fill="#3678FF"
          fillOpacity="0.1"
        />
        <path
          d="M214 272 C258 266, 294 254, 336 260 C376 266, 408 258, 446 254 C492 250, 536 248, 594 254"
          stroke="#AAB4C8"
          strokeOpacity="0.4"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
        <path
          d="M214 276 L248 264 L274 278 L302 256 L332 268 L360 244 L388 262 L416 252 L442 152 L462 126 L482 232 L512 258 L544 246 L574 260 L594 252"
          stroke="url(#itLine)"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        <line
          x1="462"
          y1="88"
          x2="462"
          y2="340"
          stroke="#13C9E8"
          strokeOpacity="0.45"
          strokeDasharray="3 4"
        />
        <circle cx="462" cy="126" r="24" stroke="#762BFF" strokeOpacity="0.55" strokeWidth="1.2" />
        <circle cx="462" cy="126" r="12" stroke="#13C9E8" strokeOpacity="0.85" strokeWidth="1.4" />
        <circle cx="462" cy="126" r="4.5" fill="#13C9E8" />

        <line x1="478" y1="112" x2="508" y2="96" stroke="#13C9E8" strokeWidth="1" />
        <text
          x="514"
          y="99"
          fill="#13C9E8"
          fontFamily="JetBrains Mono, monospace"
          fontSize="8.5"
          letterSpacing="1.4"
        >
          ANOMALY
        </text>
        <text
          x="514"
          y="113"
          fill="#F4F6FF"
          fontFamily="Inter, sans-serif"
          fontSize="11"
        >
          Outlier isolated
        </text>

        {/* Bottom histogram distribution */}
        <line x1="214" y1="340" x2="594" y2="340" stroke="#AAB4C8" strokeOpacity="0.16" />
        {[
          12, 18, 10, 22, 14, 16, 26, 20, 12, 18, 24, 15, 22, 30, 18, 56, 42, 24,
          16, 14, 22, 18, 12, 16, 20,
        ].map((h, i) => {
          const isOutlier = i === 15 || i === 16;
          return (
            <rect
              key={`bar-${i}`}
              x={218 + i * 15}
              y={398 - h}
              width="7"
              rx="1.5"
              height={h}
              fill={isOutlier ? 'url(#itLine)' : '#3678FF'}
              fillOpacity={isOutlier ? 0.95 : 0.28}
            />
          );
        })}

        <text
          x="214"
          y="328"
          fill="#7C88A1"
          fontFamily="JetBrains Mono, monospace"
          fontSize="8"
          letterSpacing="1.4"
        >
          RULE + ML HYBRID DISTRIBUTION
        </text>
        <text
          x="594"
          y="412"
          textAnchor="end"
          fill="#7C88A1"
          fontFamily="JetBrains Mono, monospace"
          fontSize="8"
          letterSpacing="1.4"
        >
          FIG_01
        </text>
      </svg>
    </div>
  );
}

export function DataSparkIllustration({ className = '' }) {
  const nodes = [
    { id: 'n1', cx: 148, cy: 132, r: 9, fill: '#3678FF', label: 'DOC' },
    { id: 'n2', cx: 266, cy: 102, r: 7, fill: '#762BFF', label: '' },
    { id: 'n3', cx: 232, cy: 214, r: 16, fill: '#13C9E8', label: 'RAG' },
    { id: 'n4', cx: 368, cy: 158, r: 12, fill: '#762BFF', label: '' },
    { id: 'n5', cx: 432, cy: 256, r: 10, fill: '#3678FF', label: '' },
    { id: 'n6', cx: 318, cy: 304, r: 8, fill: '#13C9E8', label: '' },
    { id: 'n7', cx: 154, cy: 294, r: 8, fill: '#762BFF', label: '' },
    { id: 'n8', cx: 492, cy: 144, r: 7, fill: '#13C9E8', label: '' },
    { id: 'n9', cx: 518, cy: 298, r: 6, fill: '#3678FF', label: '' },
  ];

  const edges = [
    [0, 1],
    [0, 2],
    [1, 2],
    [1, 3],
    [2, 3],
    [2, 5],
    [2, 6],
    [3, 4],
    [3, 7],
    [4, 5],
    [4, 8],
    [5, 6],
    [7, 4],
  ];

  return (
    <div
      className={`relative w-full aspect-[5/4] rounded-xl bg-[#080D1B] border border-rule-strong overflow-hidden ${className}`}
      role="img"
      aria-label="Agentic AI and Hybrid RAG knowledge graph illustration with connected semantic nodes and document silhouettes"
    >
      <svg
        viewBox="0 0 600 480"
        className="w-full h-full block"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="ragGlow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#13C9E8" stopOpacity="0.3" />
            <stop offset="60%" stopColor="#762BFF" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#080D1B" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="600" height="480" fill="#080D1B" />
        <circle cx="268" cy="218" r="180" fill="url(#ragGlow)" />

        {/* Document folio silhouettes */}
        <g stroke="#3678FF" strokeOpacity="0.35" strokeWidth="1">
          <rect x="44" y="66" width="84" height="106" rx="4" fill="#050914" />
          <rect x="56" y="54" width="84" height="106" rx="4" fill="#0D1628" />
          <line x1="70" y1="84" x2="122" y2="84" stroke="#13C9E8" strokeOpacity="0.7" />
          <line x1="70" y1="98" x2="114" y2="98" stroke="#AAB4C8" strokeOpacity="0.45" />
          <line x1="70" y1="112" x2="126" y2="112" stroke="#AAB4C8" strokeOpacity="0.4" />
          <line x1="70" y1="126" x2="100" y2="126" stroke="#762BFF" strokeOpacity="0.7" />
        </g>

        {/* Orbital semantic cluster rings */}
        <circle
          cx="306"
          cy="226"
          r="156"
          stroke="#3678FF"
          strokeOpacity="0.18"
          strokeDasharray="4 6"
        />
        <circle cx="306" cy="226" r="108" stroke="#AAB4C8" strokeOpacity="0.12" />
        <circle cx="232" cy="214" r="44" stroke="#13C9E8" strokeOpacity="0.52" />

        <line x1="36" y1="226" x2="564" y2="226" stroke="#3678FF" strokeOpacity="0.1" />
        <line x1="306" y1="36" x2="306" y2="416" stroke="#3678FF" strokeOpacity="0.1" />

        {edges.map(([a, b], idx) => (
          <line
            key={`edge-${idx}`}
            x1={nodes[a].cx}
            y1={nodes[a].cy}
            x2={nodes[b].cx}
            y2={nodes[b].cy}
            stroke={a === 2 || b === 2 ? '#13C9E8' : '#762BFF'}
            strokeOpacity={a === 2 || b === 2 ? 0.68 : 0.34}
            strokeWidth={a === 2 || b === 2 ? 1.5 : 1}
          />
        ))}

        {nodes.map((node) => (
          <g key={node.id}>
            <circle
              cx={node.cx}
              cy={node.cy}
              r={node.r + 6}
              fill="#080D1B"
              stroke={node.fill}
              strokeOpacity="0.4"
            />
            <circle cx={node.cx} cy={node.cy} r={node.r} fill={node.fill} />
            {node.label && (
              <text
                x={node.cx}
                y={node.cy + node.r + 22}
                textAnchor="middle"
                fill="#F4F6FF"
                fontFamily="JetBrains Mono, monospace"
                fontSize="8.5"
                letterSpacing="1.6"
              >
                {node.label}
              </text>
            )}
          </g>
        ))}

        <text
          x="36"
          y="36"
          fill="#13C9E8"
          fontFamily="JetBrains Mono, monospace"
          fontSize="9.5"
          letterSpacing="1.8"
        >
          AGENTIC AI · HYBRID RAG + GRAPH
        </text>
        <text
          x="564"
          y="36"
          textAnchor="end"
          fill="#7C88A1"
          fontFamily="JetBrains Mono, monospace"
          fontSize="9"
          letterSpacing="1.5"
        >
          PLATE_02
        </text>

        <line x1="36" y1="418" x2="564" y2="418" stroke="#AAB4C8" strokeOpacity="0.18" />
        {[
          { t: 'INGEST', x: 36 },
          { t: 'EMBED', x: 162 },
          { t: 'PGVECTOR', x: 274 },
          { t: 'NEO4J', x: 416 },
          { t: 'VERIFY', x: 520 },
        ].map((step, i) => (
          <text
            key={step.t}
            x={step.x}
            y="444"
            fill={i === 2 || i === 3 ? '#13C9E8' : '#AAB4C8'}
            fontFamily="JetBrains Mono, monospace"
            fontSize="8.5"
            letterSpacing="1.5"
          >
            {step.t}
          </text>
        ))}
      </svg>
    </div>
  );
}

export function PDFCraftIllustration({ className = '' }) {
  return (
    <div
      className={`relative w-full aspect-[4/3] rounded-xl bg-[#080D1B] border border-rule-strong overflow-hidden ${className}`}
      role="img"
      aria-label="Client-side PDF utility illustration showing layered documents merging and splitting locally"
    >
      <svg
        viewBox="0 0 560 420"
        className="w-full h-full block"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="pdfGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#762BFF" />
            <stop offset="100%" stopColor="#13C9E8" />
          </linearGradient>
        </defs>
        <rect width="560" height="420" fill="#080D1B" />

        <g stroke="#3678FF" strokeOpacity="0.09">
          <line x1="280" y1="0" x2="280" y2="420" />
          <line x1="0" y1="210" x2="560" y2="210" />
        </g>

        {/* Left stack — separate pages */}
        <g transform="translate(64, 96)">
          <rect
            x="0"
            y="24"
            width="136"
            height="176"
            rx="5"
            fill="#050914"
            stroke="#3678FF"
            strokeOpacity="0.28"
          />
          <rect
            x="16"
            y="10"
            width="136"
            height="176"
            rx="5"
            fill="#0A1224"
            stroke="#762BFF"
            strokeOpacity="0.38"
          />
          <rect
            x="32"
            y="-4"
            width="136"
            height="176"
            rx="5"
            fill="#0D1628"
            stroke="#13C9E8"
            strokeOpacity="0.65"
            strokeWidth="1.3"
          />
          <rect x="52" y="20" width="48" height="5" rx="2" fill="url(#pdfGrad)" />
          <line x1="52" y1="44" x2="146" y2="44" stroke="#F4F6FF" strokeOpacity="0.45" />
          <line x1="52" y1="58" x2="132" y2="58" stroke="#AAB4C8" strokeOpacity="0.38" />
          <line x1="52" y1="72" x2="144" y2="72" stroke="#AAB4C8" strokeOpacity="0.32" />
          <line x1="52" y1="98" x2="140" y2="98" stroke="#AAB4C8" strokeOpacity="0.26" />
          <line x1="52" y1="112" x2="122" y2="112" stroke="#AAB4C8" strokeOpacity="0.24" />
          <text
            x="52"
            y="150"
            fill="#13C9E8"
            fontFamily="JetBrains Mono, monospace"
            fontSize="11"
          >
            p. 01 — 03
          </text>
        </g>

        <line
          x1="258"
          y1="204"
          x2="316"
          y2="204"
          stroke="#13C9E8"
          strokeWidth="1.6"
          strokeDasharray="4 4"
        />
        <path d="M310 198 L318 204 L310 210" stroke="#13C9E8" strokeWidth="1.6" fill="none" />
        <text
          x="287"
          y="188"
          textAnchor="middle"
          fill="#13C9E8"
          fontFamily="JetBrains Mono, monospace"
          fontSize="8.5"
          letterSpacing="1.6"
        >
          LOCAL
        </text>

        {/* Right single merged / split sheet */}
        <g transform="translate(342, 74)">
          <rect
            x="0"
            y="0"
            width="164"
            height="252"
            rx="6"
            fill="#0D1628"
            stroke="url(#pdfGrad)"
            strokeWidth="1.5"
          />
          <rect x="20" y="24" width="124" height="2" fill="#3678FF" fillOpacity="0.55" />
          <text
            x="20"
            y="54"
            fill="#F4F6FF"
            fontFamily="Space Grotesk, sans-serif"
            fontSize="22"
            fontWeight="600"
          >
            PDFCraft
          </text>
          <text
            x="20"
            y="74"
            fill="#13C9E8"
            fontFamily="JetBrains Mono, monospace"
            fontSize="8.5"
            letterSpacing="1.6"
          >
            MERGE · SPLIT
          </text>
          <line
            x1="-12"
            y1="138"
            x2="176"
            y2="138"
            stroke="#762BFF"
            strokeWidth="1.4"
            strokeDasharray="5 4"
          />
          <text
            x="20"
            y="182"
            fill="#F4F6FF"
            fontFamily="JetBrains Mono, monospace"
            fontSize="8.5"
            letterSpacing="1.4"
          >
            ZERO UPLOAD
          </text>
          <text
            x="20"
            y="200"
            fill="#AAB4C8"
            fontFamily="JetBrains Mono, monospace"
            fontSize="8"
            letterSpacing="1.2"
          >
            CLIENT-SIDE
          </text>
        </g>

        <text
          x="32"
          y="38"
          fill="#AAB4C8"
          fontFamily="JetBrains Mono, monospace"
          fontSize="9"
          letterSpacing="1.6"
        >
          DOCUMENT FOLIO ENGINE
        </text>
        <text
          x="528"
          y="386"
          textAnchor="end"
          fill="#7C88A1"
          fontFamily="JetBrains Mono, monospace"
          fontSize="8.5"
          letterSpacing="1.5"
        >
          PLATE_03
        </text>
      </svg>
    </div>
  );
}

export function BlogEditorialIllustration({ className = '' }) {
  return (
    <div
      className={`relative w-full aspect-[4/3] rounded-xl bg-[#060B18] border border-rule-strong overflow-hidden ${className}`}
      role="img"
      aria-label="Modern dark blog publishing interface illustration showing article cards, search filter, and LocalStorage persistence"
    >
      <svg
        viewBox="0 0 560 420"
        className="w-full h-full block"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="blogGrad" x1="64" y1="190" x2="248" y2="282" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#762BFF" stopOpacity="0.92" />
            <stop offset="55%" stopColor="#3678FF" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#13C9E8" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        <rect width="560" height="420" fill="#060B18" />
        <rect x="38" y="42" width="484" height="336" rx="8" fill="#0D1628" stroke="#AAB4C8" strokeOpacity="0.2" />
        <line x1="278" y1="42" x2="278" y2="378" stroke="#AAB4C8" strokeOpacity="0.14" />

        {/* Left panel — Featured article preview */}
        <text
          x="64"
          y="74"
          fill="#13C9E8"
          fontFamily="JetBrains Mono, monospace"
          fontSize="8.5"
          letterSpacing="1.6"
        >
          ISSUE_04 · CMS
        </text>
        <line x1="64" y1="84" x2="252" y2="84" stroke="#AAB4C8" strokeOpacity="0.16" />

        <text
          x="64"
          y="130"
          fill="#F4F6FF"
          fontFamily="Space Grotesk, sans-serif"
          fontSize="30"
          fontWeight="600"
        >
          Blog Studio
        </text>
        <text
          x="64"
          y="156"
          fill="#AAB4C8"
          fontFamily="Inter, sans-serif"
          fontSize="13"
        >
          Responsive CRUD &amp; Search
        </text>

        <rect x="64" y="182" width="188" height="96" rx="6" fill="url(#blogGrad)" />
        <rect x="82" y="200" width="152" height="60" rx="4" stroke="#F4F6FF" strokeOpacity="0.45" />
        <circle cx="212" cy="230" r="14" fill="#F4F6FF" fillOpacity="0.24" />

        <line x1="64" y1="306" x2="236" y2="306" stroke="#F4F6FF" strokeOpacity="0.32" strokeWidth="2" />
        <line x1="64" y1="322" x2="210" y2="322" stroke="#AAB4C8" strokeOpacity="0.28" strokeWidth="2" />
        <line x1="64" y1="338" x2="178" y2="338" stroke="#AAB4C8" strokeOpacity="0.22" strokeWidth="2" />

        {/* Right panel — CRUD operations */}
        <text
          x="304"
          y="74"
          fill="#762BFF"
          fontFamily="JetBrains Mono, monospace"
          fontSize="8.5"
          letterSpacing="1.6"
        >
          CREATE · READ · UPDATE · DELETE
        </text>
        <line x1="304" y1="84" x2="494" y2="84" stroke="#AAB4C8" strokeOpacity="0.16" />

        {[114, 130, 146, 162, 178].map((y, i) => (
          <g key={`col-${y}`}>
            <line
              x1="304"
              y1={y}
              x2={i === 4 ? 368 : 386}
              y2={y}
              stroke="#F4F6FF"
              strokeOpacity="0.32"
              strokeWidth="2"
            />
            <line
              x1="406"
              y1={y}
              x2={i === 4 ? 468 : 494}
              y2={y}
              stroke="#3678FF"
              strokeOpacity="0.45"
              strokeWidth="2"
            />
          </g>
        ))}

        <rect x="304" y="210" width="190" height="46" rx="5" fill="#080D1B" stroke="#13C9E8" strokeOpacity="0.55" />
        <text
          x="320"
          y="237"
          fill="#F4F6FF"
          fontFamily="JetBrains Mono, monospace"
          fontSize="8.5"
          letterSpacing="1.4"
        >
          LIVE SEARCH &amp; FILTER
        </text>

        <rect x="304" y="272" width="190" height="46" rx="5" fill="#111C33" stroke="#762BFF" strokeOpacity="0.48" />
        <text
          x="320"
          y="299"
          fill="#F4F6FF"
          fontFamily="JetBrains Mono, monospace"
          fontSize="8.5"
          letterSpacing="1.4"
        >
          LOCALSTORAGE SYNC
        </text>

        <text
          x="494"
          y="350"
          textAnchor="end"
          fill="#7C88A1"
          fontFamily="JetBrains Mono, monospace"
          fontSize="10"
        >
          04 / 05
        </text>
      </svg>
    </div>
  );
}

export function StudentQuizIllustration({ className = '' }) {
  return (
    <div
      className={`relative w-full aspect-[4/3] rounded-xl bg-[#060B18] border border-rule-strong overflow-hidden ${className}`}
      role="img"
      aria-label="Structured online quiz assessment illustration featuring numbered question grid, radial timer arc, and leaderboard"
    >
      <svg
        viewBox="0 0 560 420"
        className="w-full h-full block"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="quizGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#762BFF" />
            <stop offset="50%" stopColor="#3678FF" />
            <stop offset="100%" stopColor="#13C9E8" />
          </linearGradient>
        </defs>

        <rect width="560" height="420" fill="#060B18" />
        <rect x="24" y="24" width="512" height="372" rx="8" stroke="#AAB4C8" strokeOpacity="0.16" />

        <line x1="24" y1="68" x2="536" y2="68" stroke="#AAB4C8" strokeOpacity="0.16" />
        <text
          x="44"
          y="50"
          fill="#F4F6FF"
          fontFamily="JetBrains Mono, monospace"
          fontSize="9.5"
          letterSpacing="1.6"
        >
          ASSESSMENT ARCHITECTURE
        </text>
        <text
          x="516"
          y="50"
          textAnchor="end"
          fill="#13C9E8"
          fontFamily="JetBrains Mono, monospace"
          fontSize="9"
          letterSpacing="1.5"
        >
          FLASK · MYSQL
        </text>

        <text
          x="44"
          y="102"
          fill="#7C88A1"
          fontFamily="JetBrains Mono, monospace"
          fontSize="8"
          letterSpacing="1.6"
        >
          QUESTION INDEX
        </text>
        <g transform="translate(44, 118)">
          {Array.from({ length: 12 }).map((_, i) => {
            const col = i % 4;
            const row = Math.floor(i / 4);
            const active = i === 5;
            const done = i < 5;
            return (
              <g key={`q-${i}`} transform={`translate(${col * 58}, ${row * 54})`}>
                <rect
                  width="48"
                  height="42"
                  rx="5"
                  fill={active ? 'url(#quizGrad)' : done ? '#111C33' : '#080D1B'}
                  stroke={active ? '#13C9E8' : done ? '#3678FF' : '#AAB4C8'}
                  strokeOpacity={active ? 1 : done ? 0.5 : 0.18}
                />
                <text
                  x="24"
                  y="26"
                  textAnchor="middle"
                  fill="#F4F6FF"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="13"
                  fontWeight={active ? '600' : '400'}
                >
                  {String(i + 1).padStart(2, '0')}
                </text>
              </g>
            );
          })}
        </g>

        <g transform="translate(414, 186)">
          <circle cx="0" cy="0" r="68" stroke="#3678FF" strokeOpacity="0.2" strokeWidth="2.5" />
          <circle
            cx="0"
            cy="0"
            r="68"
            stroke="url(#quizGrad)"
            strokeWidth="4"
            strokeDasharray="312 427"
            strokeLinecap="round"
            transform="rotate(-90)"
          />
          <circle cx="0" cy="0" r="52" stroke="#13C9E8" strokeOpacity="0.16" strokeDasharray="3 4" />
          <text
            x="0"
            y="2"
            textAnchor="middle"
            fill="#F4F6FF"
            fontFamily="Space Grotesk, sans-serif"
            fontSize="22"
            fontWeight="600"
          >
            TIMER
          </text>
          <text
            x="0"
            y="22"
            textAnchor="middle"
            fill="#13C9E8"
            fontFamily="JetBrains Mono, monospace"
            fontSize="8"
            letterSpacing="1.6"
          >
            AUTO SCORE
          </text>
        </g>

        <line x1="44" y1="302" x2="516" y2="302" stroke="#AAB4C8" strokeOpacity="0.16" />
        <text
          x="44"
          y="324"
          fill="#7C88A1"
          fontFamily="JetBrains Mono, monospace"
          fontSize="8"
          letterSpacing="1.6"
        >
          LEADERBOARD &amp; ROLE ACCESS
        </text>
        {[
          { y: 342, w: 320, color: 'url(#quizGrad)', opacity: 0.95 },
          { y: 358, w: 260, color: '#3678FF', opacity: 0.7 },
          { y: 374, w: 198, color: '#762BFF', opacity: 0.55 },
        ].map((bar, idx) => (
          <g key={`lb-${idx}`}>
            <text
              x="44"
              y={bar.y + 6}
              fill="#AAB4C8"
              fontFamily="JetBrains Mono, monospace"
              fontSize="8"
            >
              0{idx + 1}
            </text>
            <rect x="70" y={bar.y} width="380" height="6" rx="3" fill="#131F38" />
            <rect
              x="70"
              y={bar.y}
              width={bar.w}
              height="6"
              rx="3"
              fill={bar.color}
              fillOpacity={bar.opacity}
            />
          </g>
        ))}

        <text
          x="516"
          y="380"
          textAnchor="end"
          fill="#7C88A1"
          fontFamily="JetBrains Mono, monospace"
          fontSize="8.5"
          letterSpacing="1.5"
        >
          PLATE_05
        </text>
      </svg>
    </div>
  );
}

export function ProjectIllustration({ type, className = '' }) {
  switch (type) {
    case 'insider-threat':
      return <InsiderThreatIllustration className={className} />;
    case 'dataspark':
      return <DataSparkIllustration className={className} />;
    case 'pdfcraft':
      return <PDFCraftIllustration className={className} />;
    case 'blog':
      return <BlogEditorialIllustration className={className} />;
    case 'quiz':
      return <StudentQuizIllustration className={className} />;
    default:
      return null;
  }
}

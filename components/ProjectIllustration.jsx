export default function ProjectIllustration({ variant }) {
  const stroke = '#60a5fa';
  const soft = '#93c5fd';
  const accent = '#10b981';
  const panel = '#081a44';

  const labelStyle = {
    fontSize: 8,
    fill: soft,
    fontFamily: 'inherit',
    letterSpacing: '0.02em',
  };

  const shapes = {
    etl: (
      <>
        {/* Databases */}
        <g stroke={stroke} strokeWidth="1.4" fill="none">
          <ellipse cx="82" cy="52" rx="28" ry="9" fill={panel} />
          <path d="M54 52v16c0 5 12.5 9 28 9s28-4 28-9V52" fill={panel} />
          <path d="M54 68v16c0 5 12.5 9 28 9s28-4 28-9V68" fill={panel} />
          <ellipse cx="82" cy="84" rx="28" ry="9" />
        </g>
        <text x="82" y="112" textAnchor="middle" style={labelStyle}>
          PostgreSQL
        </text>

        {/* SQL node */}
        <rect
          x="138"
          y="58"
          width="48"
          height="30"
          rx="8"
          fill={panel}
          stroke={stroke}
          strokeWidth="1.3"
        />
        <text
          x="162"
          y="77"
          textAnchor="middle"
          style={{ ...labelStyle, fontSize: 10, fill: '#e2ecff', fontWeight: 600 }}
        >
          SQL
        </text>

        {/* Flow lines */}
        <g stroke={stroke} strokeWidth="1.3" fill="none" strokeLinecap="round">
          <path d="M110 72h26" />
          <path d="M188 73h34l14-10h20" />
          <path d="M256 63h18" />
          <path d="M330 100c18 0 22 18 38 18h16" />
          <path d="M300 130v22h32" strokeDasharray="3 4" />
        </g>
        <g fill={accent}>
          <circle cx="224" cy="63" r="2.4" />
          <circle cx="274" cy="103" r="2.6" />
        </g>

        {/* Processing unit */}
        <rect
          x="238"
          y="48"
          width="92"
          height="64"
          rx="13"
          fill={panel}
          stroke={stroke}
          strokeWidth="1.4"
        />
        <g stroke={soft} strokeWidth="1.3" fill="none">
          <ellipse cx="262" cy="68" rx="11" ry="4.5" />
          <path d="M251 68v12c0 2.5 4.9 4.5 11 4.5s11-2 11-4.5V68" />
          <ellipse cx="288" cy="68" rx="11" ry="4.5" />
          <path d="M277 68v12c0 2.5 4.9 4.5 11 4.5s11-2 11-4.5V68" />
          <path d="M262 86v10h18V86" />
        </g>
        <text x="284" y="42" textAnchor="middle" style={{ ...labelStyle, fill: accent, fontWeight: 600 }}>
          +200K Records
        </text>
        <text x="284" y="128" textAnchor="middle" style={labelStyle}>
          Data-processing Pipelines
        </text>

        {/* Secure shield */}
        <g transform="translate(396 42)">
          <path
            d="M24 0l22 8v18c0 15-10 25-22 30C12 51 2 41 2 26V8z"
            fill={panel}
            stroke={stroke}
            strokeWidth="1.4"
          />
          <path
            d="M14 26l7 7 13-14"
            fill="none"
            stroke={accent}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <text x="420" y="112" textAnchor="middle" style={labelStyle}>
          Secure Banking ETL
        </text>
        <text x="420" y="124" textAnchor="middle" style={labelStyle}>
          QA / QC Validation
        </text>

        {/* Chart card */}
        <g transform="translate(356 138)">
          <rect width="92" height="52" rx="10" fill={panel} stroke={stroke} strokeWidth="1.2" opacity="0.95" />
          <g fill={soft} opacity="0.85">
            <rect x="14" y="28" width="9" height="14" rx="2" />
            <rect x="30" y="20" width="9" height="22" rx="2" />
            <rect x="46" y="24" width="9" height="18" rx="2" />
            <rect x="62" y="12" width="9" height="30" rx="2" fill={accent} />
          </g>
        </g>

        {/* Ingestion nodes bottom-left */}
        <g transform="translate(142 138)">
          <rect width="84" height="46" rx="10" fill={panel} stroke={stroke} strokeWidth="1.2" />
          <path d="M16 18h18M16 26h24M16 34h12" stroke={soft} strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="64" cy="24" r="7" fill="none" stroke={accent} strokeWidth="1.4" />
          <path d="M61 24h6M64 21v6" stroke={accent} strokeWidth="1.4" strokeLinecap="round" />
        </g>
        <text x="184" y="198" textAnchor="middle" style={labelStyle}>
          Data Ingestion
        </text>
      </>
    ),
    healthcare: (
      <>
        {/* Clinical document */}
        <g transform="translate(70 38)">
          <rect width="92" height="118" rx="12" fill={panel} stroke={stroke} strokeWidth="1.4" />
          <rect x="18" y="18" width="26" height="20" rx="5" fill="none" stroke={accent} strokeWidth="1.5" />
          <path d="M31 22v12M25 28h12" stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
          <g stroke={soft} strokeWidth="1.4" strokeLinecap="round" opacity="0.8">
            <path d="M18 54h56M18 66h44M18 78h52M18 90h32" />
          </g>
        </g>
        <text x="116" y="176" textAnchor="middle" style={labelStyle}>
          Clinical Documents
        </text>

        {/* Chunk / embedding nodes */}
        <g stroke={stroke} strokeWidth="1.3" fill="none">
          <path d="M164 70h42l18-14" />
          <path d="M164 96h42l18 14" />
          <path d="M206 56h26" />
          <path d="M206 110h26" />
        </g>
        <g fill={panel} stroke={stroke} strokeWidth="1.2">
          <rect x="160" y="48" width="42" height="16" rx="5" />
          <rect x="160" y="88" width="42" height="16" rx="5" />
          <rect x="160" y="68" width="42" height="16" rx="5" />
        </g>
        <text x="181" y="126" textAnchor="middle" style={labelStyle}>
          Chunking · Embeddings
        </text>

        {/* Vector / chat panel */}
        <rect x="246" y="34" width="124" height="96" rx="16" fill={panel} stroke={stroke} strokeWidth="1.4" />
        <g fill="none" stroke={soft} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M268 56h80v34h-42l-14 12V90h-24z" fill="rgba(37,99,235,0.18)" stroke={stroke} />
          <path d="M280 68h50M280 78h34" />
        </g>
        <g fill={accent}>
          <circle cx="342" cy="112" r="3" />
          <circle cx="330" cy="112" r="3" opacity="0.55" />
          <circle cx="318" cy="112" r="3" opacity="0.3" />
        </g>
        <text x="308" y="150" textAnchor="middle" style={labelStyle}>
          LangChain · LangGraph Q&amp;A
        </text>

        {/* Pulse line */}
        <polyline
          points="392,96 414,96 424,76 436,116 448,86 460,96 486,96"
          fill="none"
          stroke={accent}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="486" cy="96" r="4" fill="none" stroke={stroke} strokeWidth="1.3" />
        <text x="436" y="136" textAnchor="middle" style={labelStyle}>
          FastAPI + SQL
        </text>

        {/* Small cards */}
        <rect x="398" y="152" width="90" height="34" rx="9" fill={panel} stroke={stroke} strokeWidth="1.1" />
        <path d="M412 169h20M438 165h36M438 173h24" stroke={soft} strokeWidth="1.3" strokeLinecap="round" opacity="0.8" />
      </>
    ),
    traffic: (
      <>
        {/* Road */}
        <path
          d="M86 196L228 46h104l142 150z"
          fill={panel}
          stroke={stroke}
          strokeWidth="1.3"
          opacity="0.95"
        />
        <g stroke={soft} strokeWidth="1.6" strokeDasharray="9 10" opacity="0.55" strokeLinecap="round">
          <path d="M280 70v150" />
          <path d="M208 198L268 82" />
          <path d="M352 198L292 82" />
        </g>

        {/* Traffic signal */}
        <g transform="translate(72 36)">
          <rect x="14" y="0" width="36" height="92" rx="12" fill={panel} stroke={stroke} strokeWidth="1.4" />
          <circle cx="32" cy="20" r="8" fill="none" stroke={soft} strokeWidth="1.4" />
          <circle cx="32" cy="45" r="8" fill="none" stroke={soft} strokeWidth="1.4" opacity="0.6" />
          <circle cx="32" cy="70" r="8" fill="rgba(16,185,129,0.25)" stroke={accent} strokeWidth="1.6" />
          <path d="M32 92v66" stroke={stroke} strokeWidth="2" />
        </g>
        <text x="104" y="210" textAnchor="middle" style={labelStyle}>
          Signal Control
        </text>

        {/* Camera cone */}
        <g transform="translate(426 40)">
          <rect x="0" y="0" width="58" height="30" rx="8" fill={panel} stroke={stroke} strokeWidth="1.4" />
          <circle cx="46" cy="15" r="7" fill="none" stroke={accent} strokeWidth="1.5" />
          <path d="M462 70l-86 96h100z" fill="rgba(37,99,235,0.16)" stroke={stroke} strokeWidth="1" strokeDasharray="4 4" opacity="0.8" />
        </g>
        <text x="455" y="90" textAnchor="middle" style={labelStyle}>
          YOLOv8 Detection
        </text>

        {/* Car with detection box */}
        <g transform="translate(236 110)">
          <rect x="0" y="14" width="88" height="32" rx="10" fill="rgba(37,99,235,0.25)" stroke={soft} strokeWidth="1.4" />
          <path d="M16 16l12-14h34l12 14" fill="rgba(37,99,235,0.2)" stroke={soft} strokeWidth="1.4" />
          <circle cx="20" cy="48" r="8" fill={panel} stroke={stroke} strokeWidth="1.4" />
          <circle cx="68" cy="48" r="8" fill={panel} stroke={stroke} strokeWidth="1.4" />
          {/* detection bounding box */}
          <g stroke={accent} strokeWidth="1.5" fill="none" strokeLinecap="round">
            <path d="M-10 2h-8M-10 2v-8M98 2h8M98 2v-8M-10 58h-8M-10 58v8M98 58h8M98 58v8" opacity="0" />
            <rect x="-10" y="-8" width="108" height="72" rx="6" strokeDasharray="10 6" opacity="0.9" />
          </g>
          <rect x="-8" y="-26" width="72" height="15" rx="4" fill="rgba(16,185,129,0.16)" stroke={accent} strokeWidth="0.9" />
          <text x="28" y="-15" textAnchor="middle" style={{ ...labelStyle, fill: accent, fontSize: 7 }}>
            vehicle 0.98
          </text>
        </g>
      </>
    ),
    brain: (
      <>
        {/* Scan frame */}
        <rect x="96" y="26" width="152" height="152" rx="18" fill={panel} stroke={stroke} strokeWidth="1.4" />
        <g stroke={soft} strokeWidth="1" opacity="0.35">
          <path d="M172 30v144M100 102h144" />
          <ellipse cx="172" cy="102" rx="52" ry="62" fill="none" />
        </g>
        {/* Brain shape */}
        <path
          d="M172 50c-16-10-42-4-46 18-16 4-22 24-12 38-8 14 0 34 18 38 6 14 30 18 40 6 10 12 34 8 40-6 18-4 26-24 18-38 10-14 4-34-12-38-4-22-30-28-46-18z"
          fill="rgba(37,99,235,0.18)"
          stroke={stroke}
          strokeWidth="1.6"
        />
        <g fill="none" stroke={soft} strokeWidth="1.3" strokeLinecap="round" opacity="0.8">
          <path d="M172 54v88" />
          <path d="M172 74c-12-6-20 2-20 10M172 94c-14-4-24 2-24 12M172 74c12-6 20 2 20 10M172 94c14-4 24 2 24 12" />
          <path d="M150 64c-8 2-12 10-8 16M194 64c8 2 12 10 8 16M144 112c4 8 14 12 22 8M200 112c-4 8-14 12-22 8" />
        </g>
        {/* Tumor detection marker */}
        <circle cx="194" cy="90" r="12" fill="none" stroke={accent} strokeWidth="1.5" strokeDasharray="4 3" />
        <circle cx="194" cy="90" r="3" fill={accent} />
        <text x="172" y="196" textAnchor="middle" style={labelStyle}>
          MRI Segmentation · CNN
        </text>

        {/* Classification bars */}
        <rect x="296" y="44" width="164" height="118" rx="16" fill={panel} stroke={stroke} strokeWidth="1.4" />
        <g fill="none" stroke={soft} strokeWidth="1.3" strokeLinecap="round">
          <path d="M316 68h64" />
          <path d="M316 88h44" />
          <path d="M316 108h52" />
          <path d="M316 128h36" />
        </g>
        <g fill="rgba(96,165,250,0.25)" stroke={stroke} strokeWidth="1.2">
          <rect x="388" y="58" width="52" height="16" rx="5" />
          <rect x="370" y="78" width="70" height="16" rx="5" />
          <rect x="380" y="98" width="60" height="16" rx="5" />
          <rect x="398" y="118" width="42" height="16" rx="5" stroke={accent} fill="rgba(16,185,129,0.18)" />
        </g>
        <text x="378" y="180" textAnchor="middle" style={labelStyle}>
          Tumor Classification
        </text>
        <circle cx="470" cy="68" r="4" fill={accent} />
      </>
    ),
    migration: (
      <>
        {/* Globe */}
        <g transform="translate(82 42)">
          <circle cx="74" cy="70" r="58" fill={panel} stroke={stroke} strokeWidth="1.5" />
          <ellipse cx="74" cy="70" rx="26" ry="58" fill="none" stroke={soft} strokeWidth="1.1" opacity="0.7" />
          <ellipse cx="74" cy="70" rx="58" ry="22" fill="none" stroke={soft} strokeWidth="1.1" opacity="0.7" />
          <path d="M16 70h116M30 42h88M30 98h88" fill="none" stroke={soft} strokeWidth="1" opacity="0.55" />
        </g>
        <text x="156" y="190" textAnchor="middle" style={labelStyle}>
          Global Migration Flows
        </text>

        {/* Flow arcs */}
        <g fill="none" strokeLinecap="round">
          <path d="M204 72c44-24 76-22 104 2" stroke={accent} strokeWidth="1.8" strokeDasharray="5 5" />
          <path d="M204 112c48 26 86 20 114-8" stroke={stroke} strokeWidth="1.5" />
          <path d="M218 148c38 22 78 16 106-6" stroke={soft} strokeWidth="1.2" opacity="0.6" />
        </g>
        <g fill={accent}>
          <path d="M302 68l10 4-8 7z" />
        </g>
        <circle cx="256" cy="64" r="4" fill={panel} stroke={accent} strokeWidth="1.4" />
        <circle cx="272" cy="108" r="4" fill={panel} stroke={stroke} strokeWidth="1.4" />

        {/* Chart card */}
        <rect x="336" y="38" width="136" height="128" rx="16" fill={panel} stroke={stroke} strokeWidth="1.4" />
        <g fill={soft} opacity="0.75">
          <rect x="356" y="110" width="16" height="34" rx="4" />
          <rect x="382" y="88" width="16" height="56" rx="4" />
          <rect x="408" y="72" width="16" height="72" rx="4" />
          <rect x="434" y="54" width="16" height="90" rx="4" fill={accent} opacity="0.85" />
        </g>
        <path d="M352 98l28-18 26 8 34-26" fill="none" stroke={accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" />
        <text x="404" y="184" textAnchor="middle" style={labelStyle}>
          Pandas · SQL · ETL
        </text>
      </>
    ),
    portfolio: (
      <>
        {/* Browser window */}
        <rect x="110" y="34" width="340" height="160" rx="16" fill={panel} stroke={stroke} strokeWidth="1.5" />
        <path d="M110 64h340" stroke={stroke} strokeWidth="1.2" />
        <g fill={soft}>
          <circle cx="132" cy="49" r="4" opacity="0.8" />
          <circle cx="148" cy="49" r="4" opacity="0.55" />
          <circle cx="164" cy="49" r="4" opacity="0.35" />
        </g>
        {/* Nav bar */}
        <rect x="132" y="80" width="296" height="18" rx="9" fill="rgba(37,99,235,0.18)" stroke={stroke} strokeWidth="1" />
        <circle cx="146" cy="89" r="4" fill="none" stroke={accent} strokeWidth="1.3" />
        <path d="M160 89h34M262 89h22M292 89h22" stroke={soft} strokeWidth="1.4" strokeLinecap="round" opacity="0.75" />
        <rect x="330" y="83" width="34" height="12" rx="6" fill="none" stroke={accent} strokeWidth="1.2" />
        {/* Hero blocks */}
        <rect x="132" y="114" width="130" height="14" rx="5" fill="rgba(96,165,250,0.35)" />
        <rect x="132" y="136" width="108" height="10" rx="4" fill="rgba(96,165,250,0.2)" />
        <rect x="132" y="158" width="76" height="20" rx="10" fill="rgba(37,99,235,0.4)" stroke={stroke} strokeWidth="1" />
        {/* Portrait block */}
        <path d="M300 114l24 8v24c0 16-12 28-24 34-12-6-24-18-24-34v-24z" fill="rgba(16,185,129,0.12)" stroke={stroke} strokeWidth="1.3" />
        <circle cx="300" cy="136" r="8" fill="none" stroke={accent} strokeWidth="1.4" />
        {/* Code symbols */}
        <g fill="none" stroke={soft} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" opacity="0.8">
          <path d="M462 86l-10 12 10 12M492 86l10 12-10 12M480 84l-8 28" />
        </g>
        <text x="280" y="214" textAnchor="middle" style={labelStyle}>
          React · Vite · Responsive UI
        </text>
      </>
    ),
  };

  return (
    <svg
      className="project-illustration"
      viewBox="0 0 560 230"
      role="img"
      aria-label={`${variant || 'project'} illustration`}
      preserveAspectRatio="xMidYMid meet"
    >
      {shapes[variant] || shapes.etl}
    </svg>
  );
}

import type { ProjectVisualKey } from "@lib/content";

interface ProjectVisualProps {
  variant: ProjectVisualKey;
}

function FisioLinkSchematic() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 480 220"
      fill="none"
      className="h-full w-full"
    >
      {/* Subtle architectural grid */}
      <g stroke="currentColor" strokeOpacity="0.06" strokeWidth="1">
        <line x1="0" y1="55" x2="480" y2="55" />
        <line x1="0" y1="110" x2="480" y2="110" />
        <line x1="0" y1="165" x2="480" y2="165" />
        <line x1="120" y1="0" x2="120" y2="220" />
        <line x1="240" y1="0" x2="240" y2="220" />
        <line x1="360" y1="0" x2="360" y2="220" />
      </g>

      {/* Pipeline connectors */}
      <path
        d="M144 108 H176 M304 108 H336"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="1.25"
        strokeDasharray="3 4"
      />
      <path
        d="M240 142 V172"
        stroke="var(--accent-warm)"
        strokeOpacity="0.55"
        strokeWidth="1.25"
      />

      {/* Node 1: Next.js Web */}
      <rect
        x="18"
        y="76"
        width="126"
        height="64"
        rx="8"
        fill="#111114"
        stroke="#2a2a33"
      />
      <text
        x="81"
        y="103"
        textAnchor="middle"
        fill="#f4f4f6"
        fontSize="12"
        fontFamily="var(--font-geist-sans), sans-serif"
        fontWeight="600"
      >
        Next.js UI
      </text>
      <text
        x="81"
        y="123"
        textAnchor="middle"
        fill="#a1a1ad"
        fontSize="10.5"
        fontFamily="var(--font-geist-mono), monospace"
      >
        Agenda / App
      </text>

      {/* Node 2: NestJS API (Copper accent border) */}
      <rect
        x="176"
        y="72"
        width="128"
        height="72"
        rx="8"
        fill="#161412"
        stroke="var(--accent-warm)"
        strokeOpacity="0.65"
      />
      <circle cx="290" cy="86" r="3.2" fill="var(--accent-warm)" />
      <text
        x="240"
        y="103"
        textAnchor="middle"
        fill="#f4f4f6"
        fontSize="12"
        fontFamily="var(--font-geist-sans), sans-serif"
        fontWeight="600"
      >
        NestJS API
      </text>
      <text
        x="240"
        y="124"
        textAnchor="middle"
        fill="#e6956c"
        fontSize="10.5"
        fontFamily="var(--font-geist-mono), monospace"
      >
        Multi-tenant
      </text>

      {/* Node 3: Supabase */}
      <rect
        x="336"
        y="76"
        width="126"
        height="64"
        rx="8"
        fill="#111114"
        stroke="#2a2a33"
      />
      <text
        x="399"
        y="103"
        textAnchor="middle"
        fill="#f4f4f6"
        fontSize="12"
        fontFamily="var(--font-geist-sans), sans-serif"
        fontWeight="600"
      >
        Supabase
      </text>
      <text
        x="399"
        y="123"
        textAnchor="middle"
        fill="#a1a1ad"
        fontSize="10.5"
        fontFamily="var(--font-geist-mono), monospace"
      >
        Postgres / Auth
      </text>

      {/* Bottom CI/CD strip */}
      <rect
        x="136"
        y="172"
        width="208"
        height="30"
        rx="6"
        fill="#111114"
        stroke="#23232a"
      />
      <text
        x="240"
        y="191"
        textAnchor="middle"
        fill="#a1a1ad"
        fontSize="10.5"
        fontFamily="var(--font-geist-mono), monospace"
      >
        GitHub Actions → Vercel
      </text>
    </svg>
  );
}

function ReactAiAgentSchematic() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 480 220"
      fill="none"
      className="h-full w-full"
    >
      {/* Subtle architectural grid */}
      <g stroke="currentColor" strokeOpacity="0.06" strokeWidth="1">
        <line x1="0" y1="55" x2="480" y2="55" />
        <line x1="0" y1="110" x2="480" y2="110" />
        <line x1="0" y1="165" x2="480" y2="165" />
        <line x1="120" y1="0" x2="120" y2="220" />
        <line x1="240" y1="0" x2="240" y2="220" />
        <line x1="360" y1="0" x2="360" y2="220" />
      </g>

      {/* ReAct reasoning loop arc */}
      <path
        d="M196 76 C214 38, 266 38, 284 76"
        stroke="var(--accent-warm)"
        strokeOpacity="0.6"
        strokeWidth="1.25"
      />
      <path
        d="M144 112 H174 M306 112 H336"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="1.25"
        strokeDasharray="3 4"
      />

      {/* Node 1: Git Repo */}
      <rect
        x="18"
        y="80"
        width="126"
        height="64"
        rx="8"
        fill="#111114"
        stroke="#2a2a33"
      />
      <text
        x="81"
        y="107"
        textAnchor="middle"
        fill="#f4f4f6"
        fontSize="12"
        fontFamily="var(--font-geist-sans), sans-serif"
        fontWeight="600"
      >
        Git Repo
      </text>
      <text
        x="81"
        y="127"
        textAnchor="middle"
        fill="#a1a1ad"
        fontSize="10.5"
        fontFamily="var(--font-geist-mono), monospace"
      >
        AST / Files
      </text>

      {/* Node 2: ReAct + Gemini Core */}
      <rect
        x="174"
        y="76"
        width="132"
        height="72"
        rx="8"
        fill="#161412"
        stroke="var(--accent-warm)"
        strokeOpacity="0.65"
      />
      <circle cx="292" cy="90" r="3.2" fill="var(--accent-warm)" />
      <text
        x="240"
        y="107"
        textAnchor="middle"
        fill="#f4f4f6"
        fontSize="12"
        fontFamily="var(--font-geist-sans), sans-serif"
        fontWeight="600"
      >
        Gemini ReAct
      </text>
      <text
        x="240"
        y="128"
        textAnchor="middle"
        fill="#e6956c"
        fontSize="10.5"
        fontFamily="var(--font-geist-mono), monospace"
      >
        Python Agent
      </text>

      {/* Node 3: Docs output */}
      <rect
        x="336"
        y="80"
        width="126"
        height="64"
        rx="8"
        fill="#111114"
        stroke="#2a2a33"
      />
      <text
        x="399"
        y="107"
        textAnchor="middle"
        fill="#f4f4f6"
        fontSize="12"
        fontFamily="var(--font-geist-sans), sans-serif"
        fontWeight="600"
      >
        Tech Docs
      </text>
      <text
        x="399"
        y="127"
        textAnchor="middle"
        fill="#a1a1ad"
        fontSize="10.5"
        fontFamily="var(--font-geist-mono), monospace"
      >
        Markdown
      </text>

      {/* Top label on loop */}
      <text
        x="240"
        y="38"
        textAnchor="middle"
        fill="#e6956c"
        fontSize="10.5"
        fontFamily="var(--font-geist-mono), monospace"
      >
        Reason → Act → Observe
      </text>
    </svg>
  );
}

function ProjectVisual({ variant }: ProjectVisualProps) {
  return (
    <div className="relative aspect-[16/7.5] w-full overflow-hidden border-b border-border bg-[#0c0c0f] transition-colors duration-[220ms] group-hover/project:bg-[#0e0e12]">
      {variant === "fisiolink" ? (
        <FisioLinkSchematic />
      ) : (
        <ReactAiAgentSchematic />
      )}
    </div>
  );
}

export { ProjectVisual };

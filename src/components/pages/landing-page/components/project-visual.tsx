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
      {/* Subtle orbital editorial curve */}
      <path
        d="M -20 175 C 120 28, 340 24, 500 165"
        stroke="var(--accent-warm)"
        strokeOpacity="0.45"
        strokeWidth="1.25"
      />

      {/* Pipeline connectors */}
      <path
        d="M144 104 H176 M304 104 H336"
        stroke="var(--foreground)"
        strokeOpacity="0.32"
        strokeWidth="1.25"
        strokeDasharray="3 4"
      />
      <path
        d="M240 138 V168"
        stroke="var(--accent-warm-soft)"
        strokeOpacity="0.7"
        strokeWidth="1.25"
      />

      {/* Node 1: Next.js Web */}
      <rect
        x="18"
        y="72"
        width="126"
        height="64"
        rx="20"
        fill="var(--surface-container)"
        stroke="var(--border)"
      />
      <text
        x="81"
        y="99"
        textAnchor="middle"
        fill="var(--foreground)"
        fontSize="12.5"
        fontFamily="var(--font-sofia-sans), sans-serif"
        fontWeight="600"
      >
        Next.js UI
      </text>
      <text
        x="81"
        y="119"
        textAnchor="middle"
        fill="var(--muted-foreground)"
        fontSize="11"
        fontFamily="var(--font-sofia-sans), sans-serif"
        fontWeight="450"
      >
        Agenda / App
      </text>

      {/* Node 2: NestJS API */}
      <rect
        x="176"
        y="68"
        width="128"
        height="72"
        rx="20"
        fill="var(--surface-ink)"
        stroke="var(--border)"
      />
      <circle cx="288" cy="84" r="3.5" fill="var(--accent-warm)" />
      <text
        x="240"
        y="99"
        textAnchor="middle"
        fill="#f3f0ee"
        fontSize="12.5"
        fontFamily="var(--font-sofia-sans), sans-serif"
        fontWeight="600"
      >
        NestJS API
      </text>
      <text
        x="240"
        y="120"
        textAnchor="middle"
        fill="var(--accent-warm)"
        fontSize="11"
        fontFamily="var(--font-sofia-sans), sans-serif"
        fontWeight="500"
      >
        Multi-tenant
      </text>

      {/* Node 3: Supabase */}
      <rect
        x="336"
        y="72"
        width="126"
        height="64"
        rx="20"
        fill="var(--surface-container)"
        stroke="var(--border)"
      />
      <text
        x="399"
        y="99"
        textAnchor="middle"
        fill="var(--foreground)"
        fontSize="12.5"
        fontFamily="var(--font-sofia-sans), sans-serif"
        fontWeight="600"
      >
        Supabase
      </text>
      <text
        x="399"
        y="119"
        textAnchor="middle"
        fill="var(--muted-foreground)"
        fontSize="11"
        fontFamily="var(--font-sofia-sans), sans-serif"
        fontWeight="450"
      >
        Postgres / Auth
      </text>

      {/* Bottom CI/CD pill */}
      <rect
        x="136"
        y="168"
        width="208"
        height="32"
        rx="16"
        fill="var(--surface-container)"
        stroke="var(--border)"
      />
      <text
        x="240"
        y="188"
        textAnchor="middle"
        fill="var(--foreground)"
        fontSize="11"
        fontFamily="var(--font-sofia-sans), sans-serif"
        fontWeight="500"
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
      {/* ReAct reasoning orbital loop */}
      <path
        d="M192 78 C212 36, 268 36, 288 78"
        stroke="var(--accent-warm)"
        strokeWidth="1.5"
      />
      <path
        d="M144 114 H174 M306 114 H336"
        stroke="var(--foreground)"
        strokeOpacity="0.32"
        strokeWidth="1.25"
        strokeDasharray="3 4"
      />

      {/* Node 1: Git Repo */}
      <rect
        x="18"
        y="82"
        width="126"
        height="64"
        rx="20"
        fill="var(--surface-container)"
        stroke="var(--border)"
      />
      <text
        x="81"
        y="109"
        textAnchor="middle"
        fill="var(--foreground)"
        fontSize="12.5"
        fontFamily="var(--font-sofia-sans), sans-serif"
        fontWeight="600"
      >
        Git Repo
      </text>
      <text
        x="81"
        y="129"
        textAnchor="middle"
        fill="var(--muted-foreground)"
        fontSize="11"
        fontFamily="var(--font-sofia-sans), sans-serif"
        fontWeight="450"
      >
        AST / Files
      </text>

      {/* Node 2: ReAct + Gemini Core */}
      <rect
        x="174"
        y="78"
        width="132"
        height="72"
        rx="20"
        fill="var(--surface-ink)"
        stroke="var(--border)"
      />
      <circle cx="290" cy="94" r="3.5" fill="var(--accent-warm)" />
      <text
        x="240"
        y="109"
        textAnchor="middle"
        fill="#f3f0ee"
        fontSize="12.5"
        fontFamily="var(--font-sofia-sans), sans-serif"
        fontWeight="600"
      >
        Gemini ReAct
      </text>
      <text
        x="240"
        y="130"
        textAnchor="middle"
        fill="var(--accent-warm)"
        fontSize="11"
        fontFamily="var(--font-sofia-sans), sans-serif"
        fontWeight="500"
      >
        Python Agent
      </text>

      {/* Node 3: Docs output */}
      <rect
        x="336"
        y="82"
        width="126"
        height="64"
        rx="20"
        fill="var(--surface-container)"
        stroke="var(--border)"
      />
      <text
        x="399"
        y="109"
        textAnchor="middle"
        fill="var(--foreground)"
        fontSize="12.5"
        fontFamily="var(--font-sofia-sans), sans-serif"
        fontWeight="600"
      >
        Tech Docs
      </text>
      <text
        x="399"
        y="129"
        textAnchor="middle"
        fill="var(--muted-foreground)"
        fontSize="11"
        fontFamily="var(--font-sofia-sans), sans-serif"
        fontWeight="450"
      >
        Markdown
      </text>

      {/* Top label on loop */}
      <text
        x="240"
        y="36"
        textAnchor="middle"
        fill="var(--accent-clay)"
        fontSize="11"
        fontFamily="var(--font-sofia-sans), sans-serif"
        fontWeight="600"
      >
        Reason → Act → Observe
      </text>
    </svg>
  );
}

function ProjectVisual({ variant }: ProjectVisualProps) {
  return (
    <div className="relative aspect-[16/7.5] w-full overflow-hidden rounded-[20px] border border-border bg-surface p-2">
      {variant === "fisiolink" ? (
        <FisioLinkSchematic />
      ) : (
        <ReactAiAgentSchematic />
      )}
    </div>
  );
}

export { ProjectVisual };

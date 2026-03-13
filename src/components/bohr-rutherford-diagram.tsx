import type { CSSProperties } from "react";

type BohrRutherfordDiagramProps = {
  className?: string;
};

const SHELLS = [2, 8, 18, 32, 17, 1] as const;
const PROTON_COUNT = 78;
const NEUTRON_COUNT = 117;

const CENTER = 220;
const BASE_RADIUS = 40;
const RADIUS_STEP = 24;

function getOrbitStyle(shellIndex: number): CSSProperties {
  return {
    animationDuration: `${10 + shellIndex * 3}s`,
    transformOrigin: `${CENTER}px ${CENTER}px`,
    transformBox: "view-box",
  };
}

function getPointOnCircle(angleDeg: number, radius: number) {
  const angleRad = (angleDeg * Math.PI) / 180;
  return {
    x: CENTER + radius * Math.cos(angleRad),
    y: CENTER + radius * Math.sin(angleRad),
  };
}

export function BohrRutherfordDiagram({ className }: BohrRutherfordDiagramProps) {
  return (
    <div className={["grid gap-4 md:grid-cols-[minmax(0,1fr)_12rem] md:items-center", className].filter(Boolean).join(" ")}>
      <svg
        viewBox="0 0 440 440"
        role="img"
        aria-label="Animated Bohr-Rutherford diagram of platinum with protons and neutrons shown in the nucleus"
        className="mx-auto aspect-square max-h-[23rem] w-full"
      >
        <defs>
          <radialGradient id="diagramBackdrop" cx="50%" cy="48%" r="70%">
            <stop offset="0%" stopColor="#171c23" />
            <stop offset="100%" stopColor="#0b0f14" />
          </radialGradient>
          <radialGradient id="nucleusGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
            <stop offset="42%" stopColor="#d5dbe2" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#7c8794" stopOpacity="0.48" />
          </radialGradient>
          <radialGradient id="electronGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f8fafc" stopOpacity="1" />
            <stop offset="100%" stopColor="#b7c0ca" stopOpacity="0.82" />
          </radialGradient>
        </defs>

        <rect x="0" y="0" width="440" height="440" fill="url(#diagramBackdrop)" rx="32" />
        <circle cx={CENTER} cy={CENTER} r={168} fill="none" stroke="#ffffff" strokeOpacity="0.04" />

        <g>
          {SHELLS.map((_, shellIndex) => {
            const radius = BASE_RADIUS + shellIndex * RADIUS_STEP;
            return (
              <circle
                key={`shell-${radius}`}
                cx={CENTER}
                cy={CENTER}
                r={radius}
                fill="none"
                stroke="#aab4bf"
                strokeOpacity="0.34"
                strokeWidth={shellIndex % 2 === 0 ? 1.6 : 1.1}
                strokeDasharray={shellIndex % 2 === 0 ? "6 6" : "0"}
              />
            );
          })}

          {SHELLS.map((electronCount, shellIndex) => {
            const radius = BASE_RADIUS + shellIndex * RADIUS_STEP;
            return (
              <g
                key={`orbit-${shellIndex}`}
                className={shellIndex % 2 === 0 ? "orbit-spin" : "orbit-spin-reverse"}
                style={getOrbitStyle(shellIndex)}
              >
                {Array.from({ length: electronCount }, (_, electronIndex) => {
                  const angle = (360 / electronCount) * electronIndex + shellIndex * 12;
                  const point = getPointOnCircle(angle, radius);

                  return (
                    <g key={`electron-${shellIndex}-${electronIndex}`}>
                      <circle cx={point.x} cy={point.y} r={3.8} fill="url(#electronGlow)" />
                      <circle cx={point.x} cy={point.y} r={8} fill="#d7dde5" fillOpacity="0.1" />
                    </g>
                  );
                })}
              </g>
            );
          })}

          <circle cx={CENTER} cy={CENTER} r={38} fill="url(#nucleusGlow)" />
          <circle cx={CENTER} cy={CENTER} r={39} fill="none" stroke="#f5f7fa" strokeOpacity="0.52" />
        </g>

        <g>
          <text
            x="28"
            y="42"
            fill="#e5e7eb"
            fontSize="14"
            fontWeight="700"
            fontFamily="var(--font-body), sans-serif"
            letterSpacing="0.18em"
          >
            PLATINUM
          </text>
          <text
            x="28"
            y="62"
            fill="#9ca3af"
            fontSize="11"
            fontWeight="600"
            fontFamily="var(--font-body), sans-serif"
          >
            Pt atom with rotating shells
          </text>
        </g>
        <text
          x={CENTER}
          y={CENTER + 8}
          textAnchor="middle"
          fill="#4b5563"
          fontSize="24"
          fontWeight="700"
          fontFamily="var(--font-body), sans-serif"
        >
          Pt
        </text>
        <text
          x={CENTER}
          y="408"
          textAnchor="middle"
          fill="#a1a1aa"
          fontSize="11"
          fontWeight="600"
          fontFamily="var(--font-body), sans-serif"
          letterSpacing="0.06em"
        >
          78 e- | 78 p+ | 117 n0
        </text>
      </svg>

      <div className="grid gap-3 text-xs text-zinc-300">
        <div className="rounded-xl border border-white/12 bg-zinc-900/65 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-zinc-400">Nucleus</p>
          <div className="mt-2 grid gap-2">
            <div className="rounded-lg border border-white/10 bg-white/6 px-2 py-2">
              <p className="text-[0.65rem] uppercase tracking-[0.12em] text-zinc-500">Protons</p>
              <p className="mt-1 text-lg font-semibold text-zinc-50">{PROTON_COUNT}</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/6 px-2 py-2">
              <p className="text-[0.65rem] uppercase tracking-[0.12em] text-zinc-500">Neutrons</p>
              <p className="mt-1 text-lg font-semibold text-zinc-50">{NEUTRON_COUNT}</p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-white/12 bg-zinc-900/65 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-zinc-400">Shells</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {SHELLS.map((count, idx) => (
              <div key={`shell-label-${idx}`} className="rounded-lg border border-white/10 bg-white/6 px-2 py-2 text-center">
                <p className="text-[0.6rem] uppercase tracking-[0.14em] text-zinc-500">K{idx + 1}</p>
                <p className="mt-1 font-semibold text-zinc-100">{count}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

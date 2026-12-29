export function RouteArcs() {
  return (
    <svg
      viewBox="0 0 640 250"
      className="mx-auto w-full max-w-2xl text-primary-glow"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M90 180 C 220 20, 420 10, 560 70"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="6 10"
        strokeLinecap="round"
        className="animate-route opacity-70"
      />
      <path
        d="M90 180 C 190 90, 300 60, 400 60"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="6 10"
        strokeLinecap="round"
        className="animate-route opacity-40"
      />
      {[
        { x: 90, y: 180, code: "TPE", city: "台北" },
        { x: 400, y: 60, code: "ICN", city: "首爾" },
        { x: 560, y: 70, code: "NRT", city: "東京" },
      ].map((stop) => (
        <g key={stop.code}>
          <circle cx={stop.x} cy={stop.y} r="10" fill="currentColor" opacity="0.18" />
          <circle cx={stop.x} cy={stop.y} r="4" fill="currentColor" />
          <text
            x={stop.x}
            y={stop.y + 34}
            textAnchor="middle"
            className="fill-foreground text-[17px] font-semibold tracking-widest"
          >
            {stop.code}
          </text>
          <text
            x={stop.x}
            y={stop.y + 54}
            textAnchor="middle"
            className="fill-muted-foreground text-[14px]"
          >
            {stop.city}
          </text>
        </g>
      ))}
    </svg>
  );
}

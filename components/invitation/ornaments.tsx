export function AcaraCharms() {
  return (
    <>
      <div
        className="absolute -top-10 left-8 z-20 pointer-events-none live-motion anim-charm-live"
        aria-hidden="true"
      >
        <svg className="w-6 h-16" viewBox="0 0 24 64" fill="none">
          <line
            x1="12"
            y1="0"
            x2="12"
            y2="40"
            stroke="#93C5FD"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
          <path
            d="M12 42l2 4.5 5 .4-3.7 3.2 1.1 4.9-4.4-2.5-4.4 2.5 1.1-4.9-3.7-3.2 5-.4L12 42z"
            fill="#F5B700"
          />
        </svg>
      </div>
      <div
        className="absolute -top-12 right-8 z-20 pointer-events-none live-motion anim-charm-live-rev"
        aria-hidden="true"
      >
        <svg className="w-7 h-18" viewBox="0 0 28 72" fill="none">
          <line
            x1="14"
            y1="0"
            x2="14"
            y2="44"
            stroke="#93C5FD"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
          <path d="M17 46a8.5 8.5 0 1 0 6.5 13.8 7 7 0 1 1-6.5-13.8z" fill="#60A5FA" />
        </svg>
      </div>
    </>
  )
}

export function AcaraDivider() {
  return (
    <div
      className="relative z-20 pt-7 pb-3 flex items-center justify-center gap-3.5 live-motion"
      aria-hidden="true"
    >
      <svg className="w-24 sm:w-28 h-6" viewBox="0 0 120 24" fill="none">
        <defs>
          <linearGradient
            id="curveFadeL"
            x1="0"
            y1="0"
            x2="120"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#93C5FD" stopOpacity="0" />
            <stop offset="40%" stopColor="#93C5FD" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#1E64D8" stopOpacity="0.65" />
          </linearGradient>
        </defs>
        <path
          d="M2 14 C 28 5, 56 21, 86 11 C 100 6, 110 11, 118 12"
          stroke="url(#curveFadeL)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle className="live-motion anim-glow-core" cx="62" cy="14" r="1.9" fill="#E8B229" />
        <circle cx="96" cy="9" r="1.4" fill="#60A5FA" />
      </svg>

      <div className="relative flex items-center justify-center w-11 h-11 shrink-0 live-motion anim-crescent-live">
        <svg className="w-11 h-11" viewBox="0 0 44 44" fill="none">
          <circle
            cx="22"
            cy="22"
            r="16.5"
            fill="#E8F3FF"
            stroke="#93C5FD"
            strokeWidth="1"
            strokeDasharray="2.5 2.5"
          />
          <path d="M25.2 12.2a9.6 9.6 0 1 0 7.3 15.6 7.8 7.8 0 1 1-7.3-15.6z" fill="#1E64D8" />
          <path
            className="live-motion anim-glow-core"
            d="M28.8 14.8l.9 2.1 2.3.2-1.8 1.5.5 2.3-1.9-1.2-1.9 1.2.5-2.3-1.8-1.5 2.3-.2.9-2.1z"
            fill="#E8B229"
          />
        </svg>
      </div>

      <svg className="w-24 sm:w-28 h-6 scale-x-[-1]" viewBox="0 0 120 24" fill="none">
        <path
          d="M2 14 C 28 5, 56 21, 86 11 C 100 6, 110 11, 118 12"
          stroke="url(#curveFadeL)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle className="live-motion anim-glow-core" cx="62" cy="14" r="1.9" fill="#E8B229" />
        <circle cx="96" cy="9" r="1.4" fill="#60A5FA" />
      </svg>
    </div>
  )
}

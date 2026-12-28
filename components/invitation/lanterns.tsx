export function CoverLanterns() {
  return (
    <>
      <div
        className="absolute top-0 left-5 z-10 pointer-events-none live-motion anim-lantern-left"
        aria-hidden="true"
      >
        <svg className="w-9 h-24" viewBox="0 0 36 96" fill="none">
          <line
            x1="18"
            y1="0"
            x2="18"
            y2="34"
            stroke="#1E64D8"
            strokeWidth="1.2"
            strokeOpacity="0.55"
          />
          <path
            d="M12 38h12l3 8-9 20-9-20 3-8z"
            fill="#E3F1FF"
            stroke="#1E64D8"
            strokeWidth="1.3"
          />
          <circle className="live-motion anim-glow-core" cx="18" cy="49" r="3.6" fill="#F5B700" />
        </svg>
      </div>
      <div
        className="absolute top-0 right-5 z-10 pointer-events-none live-motion anim-lantern-right"
        aria-hidden="true"
      >
        <svg className="w-8 h-20" viewBox="0 0 36 84" fill="none">
          <line
            x1="18"
            y1="0"
            x2="18"
            y2="26"
            stroke="#D8A21E"
            strokeWidth="1.2"
            strokeOpacity="0.65"
          />
          <path
            d="M12 30h12l3 8-9 20-9-20 3-8z"
            fill="#FEF3C7"
            stroke="#D8A21E"
            strokeWidth="1.3"
          />
          <circle className="live-motion anim-glow-core" cx="18" cy="41" r="3.3" fill="#F5B700" />
        </svg>
      </div>
    </>
  )
}

export function BerandaLanterns() {
  return (
    <>
      <div
        className="absolute top-0 left-4 z-10 pointer-events-none live-motion anim-lantern-left"
        aria-hidden="true"
      >
        <svg className="w-8 h-20" viewBox="0 0 36 90" fill="none">
          <line
            x1="18"
            y1="0"
            x2="18"
            y2="32"
            stroke="#1E64D8"
            strokeWidth="1.2"
            strokeOpacity="0.6"
          />
          <path
            d="M12 36h12l3 8-9 20-9-20 3-8z"
            fill="#E3F1FF"
            stroke="#1E64D8"
            strokeWidth="1.3"
          />
          <circle className="live-motion anim-glow-core" cx="18" cy="47" r="3.5" fill="#F5B700" />
        </svg>
      </div>
      <div
        className="absolute top-0 right-4 z-10 pointer-events-none live-motion anim-lantern-right"
        aria-hidden="true"
      >
        <svg className="w-7 h-16" viewBox="0 0 36 80" fill="none">
          <line
            x1="18"
            y1="0"
            x2="18"
            y2="24"
            stroke="#D8A21E"
            strokeWidth="1.2"
            strokeOpacity="0.7"
          />
          <path
            d="M12 28h12l3 8-9 20-9-20 3-8z"
            fill="#FEF3C7"
            stroke="#D8A21E"
            strokeWidth="1.3"
          />
          <circle className="live-motion anim-glow-core" cx="18" cy="39" r="3.2" fill="#F5B700" />
        </svg>
      </div>
    </>
  )
}

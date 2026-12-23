// Pure SVG ceremonial military-gala ornaments, star crest, hanging baubles, and golden filigrees.

export function CeremonialCrest({ className = 'h-20 w-20' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="crestGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B88B32" />
          <stop offset="45%" stopColor="#FBE8A6" />
          <stop offset="70%" stopColor="#E4BF64" />
          <stop offset="100%" stopColor="#9E7322" />
        </linearGradient>
        <radialGradient id="crestGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FCE9A6" stopOpacity="0.35" />
          <stop offset="65%" stopColor="#E5C168" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#E5C168" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="60" cy="60" r="56" fill="url(#crestGlow)" />
      {/* Outer ceremonial rings */}
      <circle cx="60" cy="60" r="46" stroke="url(#crestGold)" strokeWidth="1.2" opacity="0.78" />
      <circle
        cx="60"
        cy="60"
        r="41"
        stroke="url(#crestGold)"
        strokeWidth="0.75"
        strokeDasharray="2.5 3.5"
        opacity="0.7"
      />

      {/* Symmetrical laurel accents */}
      <path
        d="M27 78C20 68 18 55 23 42M93 78C100 68 102 55 97 42"
        stroke="url(#crestGold)"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.82"
      />
      <path
        d="M22 65C18 61 17 57 19 53M25 74C20 71 19 67 21 63M28 53C24 49 23 45 25 41"
        stroke="url(#crestGold)"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.78"
      />
      <path
        d="M98 65C102 61 103 57 101 53M95 74C100 71 101 67 99 63M92 53C96 49 97 45 95 41"
        stroke="url(#crestGold)"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.78"
      />

      {/* Radiant 8-pointed New Year ceremonial star */}
      <path
        d="M60 18L65.8 46.2L94 40L72 56.5L96 60L72 63.5L94 80L65.8 73.8L60 102L54.2 73.8L26 80L48 63.5L24 60L48 56.5L26 40L54.2 46.2L60 18Z"
        fill="url(#crestGold)"
        fillOpacity="0.18"
        stroke="url(#crestGold)"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />

      {/* Crisp inner 5-pointed star */}
      <path
        d="M60 36L65.8 53.2H83.8L69.2 63.8L74.8 81L60 70.4L45.2 81L50.8 63.8L36.2 53.2H54.2L60 36Z"
        fill="url(#crestGold)"
        stroke="#FFF4CC"
        strokeWidth="0.6"
        strokeLinejoin="round"
      />
      <circle cx="60" cy="60" r="3.2" fill="#FFF9E0" />
    </svg>
  );
}

export function GoldenDivider({ className = 'w-full max-w-md mx-auto' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#E5C168]/65 to-[#FBE8A6]/85" />
      <svg width="36" height="16" viewBox="0 0 36 16" fill="none" className="shrink-0">
        <path
          d="M18 1L20.4 6.2L26 8L20.4 9.8L18 15L15.6 9.8L10 8L15.6 6.2L18 1Z"
          fill="#E5C168"
        />
        <circle cx="4" cy="8" r="1.4" fill="#DCE6F5" opacity="0.75" />
        <circle cx="32" cy="8" r="1.4" fill="#DCE6F5" opacity="0.75" />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#E5C168]/65 to-[#FBE8A6]/85" />
    </div>
  );
}

export function FrameCorners() {
  const cornerCls = 'pointer-events-none absolute h-9 w-9 sm:h-11 sm:w-11 text-[#E5C168]/75';
  return (
    <>
      <svg className={`${cornerCls} top-3 left-3`} viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <path d="M2 30V6C2 3.79 3.79 2 6 2H30" stroke="currentColor" strokeWidth="1.25" />
        <path d="M7 22V9C7 7.9 7.9 7 9 7H22" stroke="currentColor" strokeWidth="0.7" opacity="0.65" />
        <circle cx="7" cy="7" r="1.8" fill="#FBE8A6" />
      </svg>
      <svg className={`${cornerCls} top-3 right-3 -scale-x-100`} viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <path d="M2 30V6C2 3.79 3.79 2 6 2H30" stroke="currentColor" strokeWidth="1.25" />
        <path d="M7 22V9C7 7.9 7.9 7 9 7H22" stroke="currentColor" strokeWidth="0.7" opacity="0.65" />
        <circle cx="7" cy="7" r="1.8" fill="#FBE8A6" />
      </svg>
      <svg className={`${cornerCls} bottom-3 left-3 -scale-y-100`} viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <path d="M2 30V6C2 3.79 3.79 2 6 2H30" stroke="currentColor" strokeWidth="1.25" />
        <path d="M7 22V9C7 7.9 7.9 7 9 7H22" stroke="currentColor" strokeWidth="0.7" opacity="0.65" />
        <circle cx="7" cy="7" r="1.8" fill="#FBE8A6" />
      </svg>
      <svg
        className={`${cornerCls} bottom-3 right-3 -scale-x-100 -scale-y-100`}
        viewBox="0 0 44 44"
        fill="none"
        aria-hidden="true"
      >
        <path d="M2 30V6C2 3.79 3.79 2 6 2H30" stroke="currentColor" strokeWidth="1.25" />
        <path d="M7 22V9C7 7.9 7.9 7 9 7H22" stroke="currentColor" strokeWidth="0.7" opacity="0.65" />
        <circle cx="7" cy="7" r="1.8" fill="#FBE8A6" />
      </svg>
    </>
  );
}

export function HangingOrnaments() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-10 overflow-hidden" aria-hidden="true">
      <div className="mx-auto flex max-w-6xl justify-between px-3 sm:px-10">
        {/* Left hanging cluster */}
        <div className="flex items-start gap-3 sm:gap-7">
          <div className="animate-sway">
            <svg width="36" height="128" viewBox="0 0 36 128" fill="none">
              <defs>
                <radialGradient id="ornGold1" cx="35%" cy="32%" r="68%">
                  <stop offset="0%" stopColor="#FFF6D2" />
                  <stop offset="40%" stopColor="#E5C168" />
                  <stop offset="100%" stopColor="#7C5613" />
                </radialGradient>
              </defs>
              <line x1="18" y1="0" x2="18" y2="86" stroke="#E5C168" strokeWidth="0.9" opacity="0.75" />
              <rect x="13" y="84" width="10" height="6" rx="1.5" fill="#E5C168" />
              <circle cx="18" cy="105" r="15.5" fill="url(#ornGold1)" />
              <ellipse cx="13" cy="99" rx="4.5" ry="2.6" transform="rotate(-28 13 99)" fill="#FFFFFF" opacity="0.48" />
            </svg>
          </div>
          <div className="animate-sway-alt hidden sm:block">
            <svg width="30" height="92" viewBox="0 0 30 92" fill="none">
              <defs>
                <radialGradient id="ornSilver1" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="45%" stopColor="#C9D8EE" />
                  <stop offset="100%" stopColor="#455B7E" />
                </radialGradient>
              </defs>
              <line x1="15" y1="0" x2="15" y2="58" stroke="#DCE6F5" strokeWidth="0.85" opacity="0.65" />
              <rect x="11" y="56" width="8" height="5" rx="1.2" fill="#DCE6F5" />
              <circle cx="15" cy="73" r="12" fill="url(#ornSilver1)" />
              <ellipse cx="11.5" cy="68.5" rx="3.4" ry="2" transform="rotate(-25 11.5 68.5)" fill="#FFFFFF" opacity="0.58" />
            </svg>
          </div>
        </div>

        {/* Right hanging cluster */}
        <div className="flex items-start gap-3 sm:gap-7">
          <div className="animate-sway hidden sm:block">
            <svg width="30" height="104" viewBox="0 0 30 104" fill="none">
              <defs>
                <radialGradient id="ornSilver2" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="45%" stopColor="#C9D8EE" />
                  <stop offset="100%" stopColor="#455B7E" />
                </radialGradient>
              </defs>
              <line x1="15" y1="0" x2="15" y2="70" stroke="#DCE6F5" strokeWidth="0.85" opacity="0.65" />
              <rect x="11" y="68" width="8" height="5" rx="1.2" fill="#DCE6F5" />
              <circle cx="15" cy="85" r="12" fill="url(#ornSilver2)" />
              <ellipse cx="11.5" cy="80.5" rx="3.4" ry="2" transform="rotate(-25 11.5 80.5)" fill="#FFFFFF" opacity="0.58" />
            </svg>
          </div>
          <div className="animate-sway-alt">
            <svg width="36" height="142" viewBox="0 0 36 142" fill="none">
              <defs>
                <radialGradient id="ornGold2" cx="35%" cy="32%" r="68%">
                  <stop offset="0%" stopColor="#FFF6D2" />
                  <stop offset="40%" stopColor="#E5C168" />
                  <stop offset="100%" stopColor="#7C5613" />
                </radialGradient>
              </defs>
              <line x1="18" y1="0" x2="18" y2="100" stroke="#E5C168" strokeWidth="0.9" opacity="0.75" />
              <rect x="13" y="98" width="10" height="6" rx="1.5" fill="#E5C168" />
              <circle cx="18" cy="119" r="15.5" fill="url(#ornGold2)" />
              <ellipse cx="13" cy="113" rx="4.5" ry="2.6" transform="rotate(-28 13 113)" fill="#FFFFFF" opacity="0.48" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FestiveTreeSilhouette({ side }: { side: 'left' | 'right' }) {
  const lights = [
    { cx: 68, cy: 52, delay: '0s', r: 2.3, color: '#FCE9A6' },
    { cx: 52, cy: 84, delay: '0.6s', r: 2.1, color: '#FFFFFF' },
    { cx: 82, cy: 96, delay: '1.1s', r: 2.4, color: '#E5C168' },
    { cx: 44, cy: 132, delay: '0.3s', r: 2.5, color: '#FCE9A6' },
    { cx: 92, cy: 140, delay: '1.4s', r: 2.1, color: '#DCE6F5' },
    { cx: 66, cy: 158, delay: '0.9s', r: 2.6, color: '#E5C168' },
    { cx: 34, cy: 184, delay: '1.7s', r: 2.3, color: '#FFFFFF' },
    { cx: 78, cy: 196, delay: '0.4s', r: 2.6, color: '#FCE9A6' },
    { cx: 102, cy: 192, delay: '1.2s', r: 2.2, color: '#E5C168' },
    { cx: 50, cy: 224, delay: '0.8s', r: 2.8, color: '#FCE9A6' },
    { cx: 90, cy: 230, delay: '1.9s', r: 2.3, color: '#DCE6F5' },
  ];

  return (
    <svg
      viewBox="0 0 140 270"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none hidden lg:block absolute bottom-0 w-44 opacity-55 ${
        side === 'left' ? 'left-6' : 'right-6 -scale-x-100'
      }`}
    >
      <defs>
        <linearGradient id={`treeGrad-${side}`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#1B3B6F" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#051126" stopOpacity="0.95" />
        </linearGradient>
        <radialGradient id={`starHalo-${side}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF5C8" stopOpacity="0.9" />
          <stop offset="45%" stopColor="#E5C168" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#E5C168" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Top star halo */}
      <circle cx="70" cy="20" r="18" fill={`url(#starHalo-${side})`} className="animate-halo-breathe" />
      <path
        d="M70 8L72.8 16.5H81.6L74.5 21.6L77.2 30L70 24.8L62.8 30L65.5 21.6L58.4 16.5H67.2L70 8Z"
        fill="#FCE9A6"
      />

      {/* Tiered evergreen silhouettes */}
      <path d="M70 28L38 82H102L70 28Z" fill={`url(#treeGrad-${side})`} stroke="#E5C168" strokeOpacity="0.22" strokeWidth="0.7" />
      <path d="M70 64L28 134H112L70 64Z" fill={`url(#treeGrad-${side})`} stroke="#E5C168" strokeOpacity="0.2" strokeWidth="0.7" />
      <path d="M70 108L18 190H122L70 108Z" fill={`url(#treeGrad-${side})`} stroke="#E5C168" strokeOpacity="0.2" strokeWidth="0.7" />
      <path d="M70 154L8 248H132L70 154Z" fill={`url(#treeGrad-${side})`} stroke="#E5C168" strokeOpacity="0.18" strokeWidth="0.7" />
      <rect x="61" y="248" width="18" height="22" fill="#0B1933" />

      {/* Warm twinkling garland curves */}
      <path d="M52 72Q70 86 90 74" stroke="#E5C168" strokeOpacity="0.45" strokeWidth="0.9" fill="none" />
      <path d="M40 122Q70 144 102 124" stroke="#E5C168" strokeOpacity="0.45" strokeWidth="0.9" fill="none" />
      <path d="M28 178Q70 206 114 180" stroke="#E5C168" strokeOpacity="0.42" strokeWidth="0.9" fill="none" />
      <path d="M18 228Q70 256 122 226" stroke="#E5C168" strokeOpacity="0.38" strokeWidth="0.9" fill="none" />

      {lights.map((l, idx) => (
        <circle
          key={idx}
          cx={l.cx}
          cy={l.cy}
          r={l.r}
          fill={l.color}
          className="animate-tree-light"
          style={{ animationDelay: l.delay }}
        />
      ))}
    </svg>
  );
}

export const UNIT_LOGO_SRC = '/assets/aistudio/0129-logo_web_a5044102.gif';

export function CeremonialCrest({ className = 'h-24 w-24' }: { className?: string }) {
  return (
    <div
      className={`relative flex items-center justify-center ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(255,232,140,0.38)_0%,rgba(245,197,66,0.14)_52%,transparent_76%)] blur-md"
      />
      <img
        src={UNIT_LOGO_SRC}
        alt="Хилийн цэргийн 0129 дүгээр ангийн бэлгэдэл"
        className="relative h-full w-full object-contain drop-shadow-[0_6px_22px_rgba(0,0,0,0.65)] drop-shadow-[0_0_16px_rgba(245,197,66,0.35)]"
      />
    </div>
  );
}

export function GoldenDivider({ className = 'w-full max-w-md mx-auto' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#F5C542]/75 to-[#FFF0A8]/95" />
      <svg width="40" height="18" viewBox="0 0 40 18" fill="none" className="shrink-0">
        <path
          d="M20 1L22.6 6.8L29 9L22.6 11.2L20 17L17.4 11.2L11 9L17.4 6.8L20 1Z"
          fill="#FFE07A"
        />
        <circle cx="4.5" cy="9" r="1.6" fill="#F5C542" opacity="0.85" />
        <circle cx="35.5" cy="9" r="1.6" fill="#F5C542" opacity="0.85" />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#F5C542]/75 to-[#FFF0A8]/95" />
    </div>
  );
}

export function FrameCorners() {
  const cornerCls = 'pointer-events-none absolute h-10 w-10 sm:h-12 sm:w-12 text-[#F5C542]/85';
  return (
    <>
      <svg className={`${cornerCls} top-3 left-3`} viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <path d="M2 30V6C2 3.79 3.79 2 6 2H30" stroke="currentColor" strokeWidth="1.35" />
        <path d="M7 22V9C7 7.9 7.9 7 9 7H22" stroke="currentColor" strokeWidth="0.75" opacity="0.75" />
        <circle cx="7" cy="7" r="2" fill="#FFF0A8" />
      </svg>
      <svg className={`${cornerCls} top-3 right-3 -scale-x-100`} viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <path d="M2 30V6C2 3.79 3.79 2 6 2H30" stroke="currentColor" strokeWidth="1.35" />
        <path d="M7 22V9C7 7.9 7.9 7 9 7H22" stroke="currentColor" strokeWidth="0.75" opacity="0.75" />
        <circle cx="7" cy="7" r="2" fill="#FFF0A8" />
      </svg>
      <svg className={`${cornerCls} bottom-3 left-3 -scale-y-100`} viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <path d="M2 30V6C2 3.79 3.79 2 6 2H30" stroke="currentColor" strokeWidth="1.35" />
        <path d="M7 22V9C7 7.9 7.9 7 9 7H22" stroke="currentColor" strokeWidth="0.75" opacity="0.75" />
        <circle cx="7" cy="7" r="2" fill="#FFF0A8" />
      </svg>
      <svg
        className={`${cornerCls} bottom-3 right-3 -scale-x-100 -scale-y-100`}
        viewBox="0 0 44 44"
        fill="none"
        aria-hidden="true"
      >
        <path d="M2 30V6C2 3.79 3.79 2 6 2H30" stroke="currentColor" strokeWidth="1.35" />
        <path d="M7 22V9C7 7.9 7.9 7 9 7H22" stroke="currentColor" strokeWidth="0.75" opacity="0.75" />
        <circle cx="7" cy="7" r="2" fill="#FFF0A8" />
      </svg>
    </>
  );
}

export function PorcelainCorners() {
  const cls = 'pointer-events-none absolute h-8 w-8 sm:h-9 sm:w-9';
  return (
    <>
      <svg className={`${cls} top-3.5 left-3.5`} viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path d="M2 24V2H24" stroke="#B81631" strokeWidth="1.8" />
        <path d="M7 17V7H17" stroke="#C9931A" strokeWidth="1.1" />
        <circle cx="7" cy="7" r="2" fill="#C9931A" />
      </svg>
      <svg className={`${cls} top-3.5 right-3.5 -scale-x-100`} viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path d="M2 24V2H24" stroke="#B81631" strokeWidth="1.8" />
        <path d="M7 17V7H17" stroke="#C9931A" strokeWidth="1.1" />
        <circle cx="7" cy="7" r="2" fill="#C9931A" />
      </svg>
      <svg className={`${cls} bottom-3.5 left-3.5 -scale-y-100`} viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path d="M2 24V2H24" stroke="#B81631" strokeWidth="1.8" />
        <path d="M7 17V7H17" stroke="#C9931A" strokeWidth="1.1" />
        <circle cx="7" cy="7" r="2" fill="#C9931A" />
      </svg>
      <svg
        className={`${cls} bottom-3.5 right-3.5 -scale-x-100 -scale-y-100`}
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
      >
        <path d="M2 24V2H24" stroke="#B81631" strokeWidth="1.8" />
        <path d="M7 17V7H17" stroke="#C9931A" strokeWidth="1.1" />
        <circle cx="7" cy="7" r="2" fill="#C9931A" />
      </svg>
    </>
  );
}

export function CrimsonGoldDivider({ className = 'w-full max-w-md mx-auto' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#B81631]/55 to-[#C9931A]" />
      <svg width="36" height="16" viewBox="0 0 36 16" fill="none" className="shrink-0">
        <path
          d="M18 1L20.4 6.2L26 8L20.4 9.8L18 15L15.6 9.8L10 8L15.6 6.2L18 1Z"
          fill="#C9931A"
        />
        <circle cx="4" cy="8" r="1.5" fill="#B81631" opacity="0.85" />
        <circle cx="32" cy="8" r="1.5" fill="#B81631" opacity="0.85" />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#B81631]/55 to-[#C9931A]" />
    </div>
  );
}

export function HangingOrnaments() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-10 overflow-hidden" aria-hidden="true">
      <div className="mx-auto flex max-w-6xl justify-between px-3 sm:px-10">
        {/* Left hanging ruby & gold ornaments */}
        <div className="flex items-start gap-3 sm:gap-7">
          <div className="animate-sway">
            <svg width="36" height="128" viewBox="0 0 36 128" fill="none">
              <defs>
                <radialGradient id="ornGoldRed1" cx="35%" cy="32%" r="68%">
                  <stop offset="0%" stopColor="#FFF7CF" />
                  <stop offset="40%" stopColor="#F5C542" />
                  <stop offset="100%" stopColor="#8A5708" />
                </radialGradient>
              </defs>
              <line x1="18" y1="0" x2="18" y2="86" stroke="#F5C542" strokeWidth="0.95" opacity="0.82" />
              <rect x="13" y="84" width="10" height="6" rx="1.5" fill="#F5C542" />
              <circle cx="18" cy="105" r="15.5" fill="url(#ornGoldRed1)" />
              <ellipse cx="13" cy="99" rx="4.5" ry="2.6" transform="rotate(-28 13 99)" fill="#FFFFFF" opacity="0.52" />
            </svg>
          </div>
          <div className="animate-sway-alt hidden sm:block">
            <svg width="30" height="94" viewBox="0 0 30 94" fill="none">
              <defs>
                <radialGradient id="ornRuby1" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#FF7A8C" />
                  <stop offset="38%" stopColor="#B81D36" />
                  <stop offset="100%" stopColor="#420611" />
                </radialGradient>
              </defs>
              <line x1="15" y1="0" x2="15" y2="60" stroke="#F5C542" strokeWidth="0.85" opacity="0.72" />
              <rect x="11" y="58" width="8" height="5" rx="1.2" fill="#F5C542" />
              <circle cx="15" cy="75" r="12" fill="url(#ornRuby1)" />
              <ellipse cx="11.5" cy="70.5" rx="3.4" ry="2" transform="rotate(-25 11.5 70.5)" fill="#FFFFFF" opacity="0.5" />
            </svg>
          </div>
        </div>

        {/* Right hanging ruby & gold ornaments */}
        <div className="flex items-start gap-3 sm:gap-7">
          <div className="animate-sway hidden sm:block">
            <svg width="30" height="106" viewBox="0 0 30 106" fill="none">
              <defs>
                <radialGradient id="ornRuby2" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#FF7A8C" />
                  <stop offset="38%" stopColor="#B81D36" />
                  <stop offset="100%" stopColor="#420611" />
                </radialGradient>
              </defs>
              <line x1="15" y1="0" x2="15" y2="72" stroke="#F5C542" strokeWidth="0.85" opacity="0.72" />
              <rect x="11" y="70" width="8" height="5" rx="1.2" fill="#F5C542" />
              <circle cx="15" cy="87" r="12" fill="url(#ornRuby2)" />
              <ellipse cx="11.5" cy="82.5" rx="3.4" ry="2" transform="rotate(-25 11.5 82.5)" fill="#FFFFFF" opacity="0.5" />
            </svg>
          </div>
          <div className="animate-sway-alt">
            <svg width="36" height="142" viewBox="0 0 36 142" fill="none">
              <defs>
                <radialGradient id="ornGoldRed2" cx="35%" cy="32%" r="68%">
                  <stop offset="0%" stopColor="#FFF7CF" />
                  <stop offset="40%" stopColor="#F5C542" />
                  <stop offset="100%" stopColor="#8A5708" />
                </radialGradient>
              </defs>
              <line x1="18" y1="0" x2="18" y2="100" stroke="#F5C542" strokeWidth="0.95" opacity="0.82" />
              <rect x="13" y="98" width="10" height="6" rx="1.5" fill="#F5C542" />
              <circle cx="18" cy="119" r="15.5" fill="url(#ornGoldRed2)" />
              <ellipse cx="13" cy="113" rx="4.5" ry="2.6" transform="rotate(-28 13 113)" fill="#FFFFFF" opacity="0.52" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FestiveTreeSilhouette({ side }: { side: 'left' | 'right' }) {
  const lights = [
    { cx: 68, cy: 52, delay: '0s', r: 2.5, color: '#FFF2B2' },
    { cx: 52, cy: 84, delay: '0.6s', r: 2.2, color: '#FFD24D' },
    { cx: 82, cy: 96, delay: '1.1s', r: 2.6, color: '#FFFFFF' },
    { cx: 44, cy: 132, delay: '0.3s', r: 2.6, color: '#FFF2B2' },
    { cx: 92, cy: 140, delay: '1.4s', r: 2.3, color: '#FFD24D' },
    { cx: 66, cy: 158, delay: '0.9s', r: 2.7, color: '#FFF2B2' },
    { cx: 34, cy: 184, delay: '1.7s', r: 2.4, color: '#FFD24D' },
    { cx: 78, cy: 196, delay: '0.4s', r: 2.8, color: '#FFF2B2' },
    { cx: 102, cy: 192, delay: '1.2s', r: 2.3, color: '#FFFFFF' },
    { cx: 50, cy: 224, delay: '0.8s', r: 2.9, color: '#FFD24D' },
    { cx: 90, cy: 230, delay: '1.9s', r: 2.5, color: '#FFF2B2' },
  ];

  return (
    <svg
      viewBox="0 0 140 270"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none hidden lg:block absolute bottom-0 w-44 opacity-52 ${
        side === 'left' ? 'left-6' : 'right-6 -scale-x-100'
      }`}
    >
      <defs>
        <linearGradient id={`treeCrimson-${side}`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#5C101E" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#1F0409" stopOpacity="0.96" />
        </linearGradient>
        <radialGradient id={`starHaloCrimson-${side}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF7CC" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#F5C542" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#F5C542" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="70" cy="20" r="20" fill={`url(#starHaloCrimson-${side})`} className="animate-halo-breathe" />
      <path
        d="M70 8L72.8 16.5H81.6L74.5 21.6L77.2 30L70 24.8L62.8 30L65.5 21.6L58.4 16.5H67.2L70 8Z"
        fill="#FFE680"
      />

      <path d="M70 28L38 82H102L70 28Z" fill={`url(#treeCrimson-${side})`} stroke="#F5C542" strokeOpacity="0.32" strokeWidth="0.75" />
      <path d="M70 64L28 134H112L70 64Z" fill={`url(#treeCrimson-${side})`} stroke="#F5C542" strokeOpacity="0.28" strokeWidth="0.75" />
      <path d="M70 108L18 190H122L70 108Z" fill={`url(#treeCrimson-${side})`} stroke="#F5C542" strokeOpacity="0.25" strokeWidth="0.75" />
      <path d="M70 154L8 248H132L70 154Z" fill={`url(#treeCrimson-${side})`} stroke="#F5C542" strokeOpacity="0.22" strokeWidth="0.75" />
      <rect x="61" y="248" width="18" height="22" fill="#2A060D" />

      <path d="M52 72Q70 86 90 74" stroke="#F5C542" strokeOpacity="0.58" strokeWidth="0.95" fill="none" />
      <path d="M40 122Q70 144 102 124" stroke="#F5C542" strokeOpacity="0.56" strokeWidth="0.95" fill="none" />
      <path d="M28 178Q70 206 114 180" stroke="#F5C542" strokeOpacity="0.52" strokeWidth="0.95" fill="none" />
      <path d="M18 228Q70 256 122 226" stroke="#F5C542" strokeOpacity="0.48" strokeWidth="0.95" fill="none" />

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

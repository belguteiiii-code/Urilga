import { Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';

interface ControlBarProps {
  isAutoScrolling: boolean;
  isMusicPlaying: boolean;
  onToggleScroll: () => void;
  onReplay: () => void;
  onToggleMusic: () => void;
}

export function ControlBar({
  isAutoScrolling,
  isMusicPlaying,
  onToggleScroll,
  onReplay,
  onToggleMusic,
}: ControlBarProps) {
  const btnBase =
    'inline-flex min-h-[40px] sm:min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-sm px-3 sm:px-4 py-2 text-[11px] sm:text-xs font-medium tracking-[0.03em] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF0A8]';

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 flex justify-center px-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 pointer-events-none"
      role="region"
      aria-label="Урилгын удирдлага"
    >
      <div className="pointer-events-auto flex max-w-full items-center gap-1 sm:gap-2 rounded-sm border border-[#F5C542]/45 bg-[#24050B]/92 p-1.5 shadow-[0_14px_42px_rgba(12,1,3,0.78)] backdrop-blur-md">
        <button
          type="button"
          onClick={onToggleScroll}
          className={`${btnBase} ${
            isAutoScrolling
              ? 'bg-[#F5C542]/20 text-[#FFF0A8] hover:bg-[#F5C542]/30'
              : 'bg-gradient-to-r from-[#C98B17] via-[#FFE27A] to-[#C98B17] text-[#26060A] font-semibold hover:brightness-105'
          }`}
        >
          {isAutoScrolling ? (
            <>
              <Pause className="h-3.5 w-3.5 shrink-0" />
              <span>Түр зогсоох</span>
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5 shrink-0" />
              <span>Үргэлжлүүлэх</span>
            </>
          )}
        </button>

        <div className="h-5 w-px bg-[#F5C542]/28" aria-hidden="true" />

        <button
          type="button"
          onClick={onReplay}
          className={`${btnBase} text-[#FFF0D6] hover:bg-[#6E1222]/70 hover:text-[#FFF8D6]`}
        >
          <RotateCcw className="h-3.5 w-3.5 shrink-0" />
          <span>Дахин үзэх</span>
        </button>

        <div className="h-5 w-px bg-[#F5C542]/28" aria-hidden="true" />

        <button
          type="button"
          onClick={onToggleMusic}
          className={`${btnBase} ${
            isMusicPlaying
              ? 'text-[#FFF0A8] hover:bg-[#F5C542]/20'
              : 'text-[#FFE6C2]/85 hover:bg-[#6E1222]/70 hover:text-[#FFF8D6]'
          }`}
        >
          {isMusicPlaying ? (
            <>
              <Volume2 className="h-3.5 w-3.5 shrink-0" />
              <span>Хөгжим унтраах</span>
            </>
          ) : (
            <>
              <VolumeX className="h-3.5 w-3.5 shrink-0" />
              <span>Хөгжим асаах</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

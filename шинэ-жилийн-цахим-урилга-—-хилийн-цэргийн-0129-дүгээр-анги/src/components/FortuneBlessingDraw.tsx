import { useState } from 'react';
import { RefreshCw, Sparkles } from 'lucide-react';
import { FrameCorners, GoldenDivider } from './Ornaments';
import { triggerFireworkBurst } from './SnowAndSparkles';

interface BlessingFortune {
  title: string;
  text: string;
}

const BLESSINGS: BlessingFortune[] = [
  {
    title: 'Алдар гавьяаны ерөөл',
    text: 'Эх орныхоо дархан хилийг бат хамгаалан, албандаа өндөр амжилт, алдар нэрээ мандуулахын өлзийтэй ерөөл оршиг!',
  },
  {
    title: 'Элбэг баяны ерөөл',
    text: 'Айл гэрт тань хишиг буян дэлгэрч, эд баялаг, амжилт бүтээл арвижин ундрах болтугай!',
  },
  {
    title: 'Эрүүл энх, амар амгалан',
    text: 'Эрүүл энх, урт насалж, сэтгэл тэнүүн, амар амгалан, аз жаргалаар дүүрэн шинэ он байх болтугай!',
  },
  {
    title: 'Хайр ба дулаан уур амьсгал',
    text: 'Хайртай хүмүүс тань үргэлж дэргэд тань байж, гэрт тань инээд хөөр, эв нэгдэл бялхаж байг!',
  },
  {
    title: 'Шинэ боломжийн гэрэл',
    text: 'Санасан үйлс бүр сэтгэлчлэн бүтэж, хүсэл мөрөөдөл тань од мэт гэрэлтэн биелэх болтугай!',
  },
  {
    title: 'Хамтын хүчний ерөөл',
    text: 'Эв эе, хамтын нөхөрлөл улам батжиж, мөр зэрэгцэн зүтгэж буй хамт олонтойгоо бахархалт амжилтыг хамтдаа бүтээгээрэй!',
  },
];

function pickRandomThree(): BlessingFortune[] {
  const pool = [...BLESSINGS];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, 3);
}

export function FortuneBlessingDraw() {
  const [deck, setDeck] = useState<BlessingFortune[]>(() => pickRandomThree());
  const [flippedIndex, setFlippedIndex] = useState<number | null>(null);

  const handleCardClick = (idx: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (flippedIndex !== null) return;
    setFlippedIndex(idx);
    const rect = e.currentTarget.getBoundingClientRect();
    triggerFireworkBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
  };

  const handleReset = () => {
    setFlippedIndex(null);
    window.setTimeout(() => {
      setDeck(pickRandomThree());
    }, 320);
  };

  return (
    <div className="invitation-card-surface invitation-foil-frame relative overflow-hidden rounded-sm px-6 py-12 text-center sm:px-12 sm:py-16">
      <FrameCorners />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-56 w-80 -translate-x-1/2 rounded-full bg-[#E5C168]/10 blur-3xl"
      />

      <p className="mb-2 text-xs font-medium tracking-[0.22em] text-[#E5C168]/90">
        БАЯРЫН ОНЦГОЙ БЭЛЭГ
      </p>
      <h3
        className="text-gold-gradient gold-glow-text text-balance text-3xl font-semibold tracking-[0.04em] sm:text-4xl"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        Шинэ оны ерөөл сугалах
      </h3>
      <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-[#DCE6F5]/78 sm:text-sm">
        Гурван алтан картаас нэгийг сонгон дарж, 2027 оныхоо өлзийтэй ерөөлийг нээгээрэй.
      </p>
      <GoldenDivider className="mx-auto my-7 max-w-[200px]" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
        {deck.map((item, idx) => {
          const isFlipped = flippedIndex === idx;
          const isMuted = flippedIndex !== null && !isFlipped;

          return (
            <div
              key={`${idx}-${item.title}`}
              className={`perspective-1200 mx-auto h-56 w-full max-w-[260px] transition-opacity duration-500 sm:h-64 ${
                isMuted ? 'opacity-45' : 'opacity-100'
              }`}
            >
              <button
                type="button"
                onClick={(e) => handleCardClick(idx, e)}
                disabled={flippedIndex !== null && !isFlipped}
                aria-label={isFlipped ? item.title : `${idx + 1}-р ерөөлийн картыг нээх`}
                className={`preserve-3d relative h-full w-full cursor-pointer rounded-sm text-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBE8A6] ${
                  isFlipped ? 'rotate-y-180' : 'hover:-translate-y-1.5'
                }`}
              >
                {/* Facedown royal-blue & gold embossed front */}
                <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-sm border border-[#E5C168]/55 bg-gradient-to-b from-[#10295A] via-[#091A3C] to-[#050E22] p-5 shadow-[0_14px_34px_rgba(0,0,0,0.52)]">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#E5C168]/55 bg-[#E5C168]/10 text-[#FBE8A6]">
                    <Sparkles className="h-6 w-6" strokeWidth={1.6} />
                  </div>
                  <span
                    className="mt-4 text-lg font-semibold tracking-[0.06em] text-[#FBE8A6]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {idx + 1}-р ерөөл
                  </span>
                  <span className="mt-1.5 text-[11px] tracking-[0.08em] text-[#DCE6F5]/70">
                    Дарж нээх
                  </span>
                </div>

                {/* Flipped golden revealed blessing */}
                <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-sm border border-[#FBE8A6]/80 bg-gradient-to-b from-[#1C3870] via-[#0E224A] to-[#071530] p-5 shadow-[0_0_32px_rgba(229,193,104,0.35)]">
                  <span className="mb-2 text-[11px] font-medium tracking-[0.16em] text-[#FBE8A6]">
                    {item.title}
                  </span>
                  <p
                    className="text-sm leading-relaxed text-[#FFF9E6] sm:text-[15px]"
                    style={{ fontFamily: 'var(--font-serif-body)' }}
                  >
                    {item.text}
                  </p>
                </div>
              </button>
            </div>
          );
        })}
      </div>

      {flippedIndex !== null && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-2 rounded-sm border border-[#E5C168]/45 px-5 py-2 text-xs font-medium tracking-[0.06em] text-[#FBE8A6] transition-colors hover:bg-[#E5C168]/16 whitespace-nowrap"
          >
            <RefreshCw className="h-3.5 w-3.5 shrink-0" />
            <span>Дахин сугалах</span>
          </button>
        </div>
      )}
    </div>
  );
}

import { useState } from 'react';
import { RefreshCw, Sparkles } from 'lucide-react';
import { CrimsonGoldDivider, PorcelainCorners } from './Ornaments';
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
    <div className="porcelain-card-surface porcelain-sharp-frame relative overflow-hidden rounded-sm px-6 py-12 text-center sm:px-12 sm:py-16">
      <PorcelainCorners />

      <p className="relative mb-2 text-xs font-bold tracking-[0.22em] text-[#B81631]">
        БАЯРЫН ОНЦГОЙ БЭЛЭГ
      </p>
      <h3
        className="text-crimson-sharp relative text-balance text-3xl font-bold tracking-[0.03em] sm:text-4xl"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        Шинэ оны ерөөл сугалах
      </h3>
      <p className="relative mx-auto mt-3 max-w-md text-xs leading-relaxed text-[#5C3A3F] sm:text-sm">
        Гурван алтан картаас нэгийг сонгон дарж, 2027 оныхоо өлзийтэй ерөөлийг нээгээрэй.
      </p>
      <CrimsonGoldDivider className="relative mx-auto my-7 max-w-[200px]" />

      <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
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
                className={`preserve-3d relative h-full w-full cursor-pointer rounded-sm text-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B81631] ${
                  isFlipped ? 'rotate-y-180' : 'hover:-translate-y-1.5'
                }`}
              >
                {/* Facedown sharp ruby-red & gold card front */}
                <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-sm border-2 border-[#D49A1F] bg-gradient-to-b from-[#B81631] via-[#8F0E23] to-[#630716] p-5 shadow-[0_12px_28px_rgba(143,14,35,0.3)]">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#FFE38A] bg-[#5C0614]/55 text-[#FFF0A8]">
                    <Sparkles className="h-6 w-6" strokeWidth={1.75} />
                  </div>
                  <span
                    className="lining-tabular mt-4 text-lg font-bold tracking-[0.06em] text-[#FFF0A8]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {idx + 1}-р ерөөл
                  </span>
                  <span className="mt-1.5 text-[11px] font-medium tracking-[0.08em] text-[#FFE8BC]/90">
                    Дарж нээх
                  </span>
                </div>

                {/* Flipped crisp white & gold revealed blessing */}
                <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-sm border-2 border-[#C9931A] bg-gradient-to-b from-[#FFFFFF] to-[#FFF6E0] p-5 shadow-[0_12px_30px_rgba(143,14,35,0.22)]">
                  <span className="mb-2 text-[11px] font-bold tracking-[0.16em] text-[#B81631]">
                    {item.title}
                  </span>
                  <p
                    className="text-sm leading-relaxed font-medium text-[#4D0A16] sm:text-[15px]"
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
        <div className="relative mt-8 flex justify-center">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-2 rounded-sm border-2 border-[#B81631] bg-[#FFFFFF] px-5 py-2 text-xs font-bold tracking-[0.06em] text-[#9E0F26] transition-colors hover:bg-[#B81631] hover:text-[#FFF8E5] whitespace-nowrap"
          >
            <RefreshCw className="h-3.5 w-3.5 shrink-0" />
            <span>Дахин сугалах</span>
          </button>
        </div>
      )}
    </div>
  );
}

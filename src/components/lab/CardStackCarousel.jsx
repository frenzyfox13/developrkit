// ============================================================================
// CardStackCarousel — Swipeable Layered Photo Deck (Zero Dependencies)
// Inspired by open-source MIT card stack patterns (21st.dev / Cult UI).
// Supports pointer drag-to-dismiss, prev/next controls & clean caption overlay.
// ============================================================================

import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const DEFAULT_SLIDES = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=900&auto=format&fit=crop',
    title: 'Above the Clouds',
    caption: 'Valais, Switzerland',
    fallback: 'linear-gradient(135deg,#0f172a,#334155)',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=900&auto=format&fit=crop',
    title: 'Glass Lake',
    caption: 'Lago di Braies, Italy',
    fallback: 'linear-gradient(135deg,#064e3b,#0d9488)',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=900&auto=format&fit=crop',
    title: 'Gold Valley',
    caption: 'Golden hour ridge',
    fallback: 'linear-gradient(135deg,#78350f,#d97706)',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=900&auto=format&fit=crop',
    title: 'Alpine Night',
    caption: 'Clear winter sky',
    fallback: 'linear-gradient(135deg,#1e1b4b,#4338ca)',
  },
];

export default function CardStackCarousel({
  slides = DEFAULT_SLIDES,
  width = 270,
  height = 330,
}) {
  const [index, setIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startXRef = useRef(0);

  const count = slides.length;
  const goNext = () => {
    setDragX(0);
    setIndex((prev) => (prev + 1) % count);
  };
  const goPrev = () => {
    setDragX(0);
    setIndex((prev) => (prev - 1 + count) % count);
  };

  const handlePointerDown = (e) => {
    setDragging(true);
    startXRef.current = e.clientX;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragging) return;
    setDragX(e.clientX - startXRef.current);
  };

  const handlePointerUp = () => {
    if (!dragging) return;
    setDragging(false);
    if (Math.abs(dragX) > 75) {
      goNext();
    } else {
      setDragX(0);
    }
  };

  const visible = [0, 1, 2].map((offset) => ({
    slide: slides[(index + offset) % count],
    depth: offset,
  }));

  return (
    <div className="flex flex-col items-center gap-5 select-none">
      <div className="relative" style={{ width, height }}>
        {visible.reverse().map(({ slide, depth }) => {
          const isTop = depth === 0;
          const rotate = isTop ? dragX * 0.06 : depth === 1 ? 3 : -3;
          const translateX = isTop ? dragX : depth === 1 ? 10 : -10;
          const translateY = depth * 12;
          const scale = 1 - depth * 0.05;

          return (
            <div
              key={`${slide.id}-${depth}`}
              onPointerDown={isTop ? handlePointerDown : undefined}
              onPointerMove={isTop ? handlePointerMove : undefined}
              onPointerUp={isTop ? handlePointerUp : undefined}
              onPointerCancel={isTop ? handlePointerUp : undefined}
              style={{
                transform: `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale}) rotate(${rotate}deg)`,
                transition: dragging && isTop ? 'none' : 'transform 340ms cubic-bezier(0.22, 1, 0.36, 1), opacity 280ms ease',
                zIndex: 30 - depth,
                opacity: 1 - depth * 0.18,
                backgroundImage: slide.fallback,
              }}
              className={`absolute inset-0 overflow-hidden rounded-2xl border border-white/20 shadow-xl ${
                isTop ? 'cursor-grab touch-none active:cursor-grabbing' : 'pointer-events-none'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                draggable={false}
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-4 text-white">
                <div className="text-sm font-semibold tracking-tight">{slide.title}</div>
                <div className="text-[11px] text-white/75">{slide.caption}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous photo"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 shadow-xs transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="font-mono text-[11px] tabular-nums text-zinc-500">
          {index + 1} / {count}
        </span>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next photo"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 shadow-xs transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}


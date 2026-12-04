import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ImageOff, X } from 'lucide-react';
import { MockGallerySlide } from '../../data/gearMock';
import { GearUiStrings } from '../../i18n/gearUi';

interface GearGalleryModalProps {
  isOpen: boolean;
  itemTitle: string;
  slides: MockGallerySlide[];
  t: GearUiStrings;
  onClose: () => void;
}

export default function GearGalleryModal({
  isOpen,
  itemTitle,
  slides,
  t,
  onClose,
}: GearGalleryModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartXRef = useRef<number | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (isOpen) {
      setActiveIndex(0);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseRef.current();
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % slides.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, slides.length]);

  if (!isOpen || slides.length === 0) return null;

  const currentSlide = slides[activeIndex] ?? slides[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const deltaX = endX - touchStartXRef.current;
    touchStartXRef.current = null;

    if (Math.abs(deltaX) < 40) return;
    if (deltaX < 0) {
      handleNext();
    } else {
      handlePrev();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-black/95 text-[#e5e2e1] backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${itemTitle} gallery`}
      onClick={onClose}
    >
      <div
        className="mx-auto flex h-full w-full max-w-[430px] flex-col justify-between px-3 py-3"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <header className="flex items-center justify-between border-b border-[#4a4e52]/40 pb-2.5">
          <div className="min-w-0 pr-2">
            <div className="truncate font-mono text-xs font-bold tracking-[0.12em] text-[#e5e2e1] uppercase">
              {itemTitle}
            </div>
            <div className="font-mono text-[10px] tracking-widest text-[#bccca1] tabular-nums">
              {t.slideLabel} {activeIndex + 1} / {slides.length}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#4a4e52]/60 bg-[#171717] text-[#c2c9bc] transition-colors hover:border-[#bccca1] hover:text-[#bccca1]"
          >
            <X className="h-4 w-4" />
          </button>
        </header>

        {/* Swipeable Media Area */}
        <div
          className="relative my-3 flex flex-1 flex-col justify-center overflow-hidden border border-[#4a4e52]/50 bg-[#141414]"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {currentSlide.imageUrl ? (
            <div className="relative flex h-full w-full items-center justify-center bg-[#0d0d0d]">
              <img
                src={currentSlide.imageUrl}
                alt={currentSlide.title}
                className="tactical-feed-img max-h-full w-full object-contain"
              />
              <div className="tactical-vignette pointer-events-none absolute inset-0" />
            </div>
          ) : (
            <div className="grid-backdrop flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
              <div className="flex h-14 w-14 items-center justify-center border border-[#4a4e52]/60 bg-[#1a1a1a] text-[#bccca1]">
                <ImageOff className="h-6 w-6" />
              </div>
              <div className="font-mono text-xs font-bold tracking-[0.14em] text-[#bccca1] uppercase">
                {t.opticalPlaceholder}
              </div>
              <p className="max-w-[260px] font-mono text-[11px] leading-relaxed text-[#8f9287]">
                {currentSlide.title}
              </p>
            </div>
          )}

          {/* Prev / Next Controls */}
          {slides.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous slide"
                className="absolute top-1/2 left-2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-[#4a4e52]/60 bg-[#121212]/80 text-[#e5e2e1] transition-colors hover:border-[#bccca1] hover:text-[#bccca1]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next slide"
                className="absolute top-1/2 right-2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-[#4a4e52]/60 bg-[#121212]/80 text-[#e5e2e1] transition-colors hover:border-[#bccca1] hover:text-[#bccca1]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {/* Caption & Dots */}
        <footer className="space-y-3 border-t border-[#4a4e52]/40 pt-2.5">
          <div>
            <div className="font-mono text-xs font-bold tracking-wider text-[#bccca1] uppercase">
              {currentSlide.title}
            </div>
            <p className="mt-0.5 text-xs leading-relaxed text-[#c2c9bc]">
              {currentSlide.caption}
            </p>
          </div>

          <div className="flex items-center justify-center gap-1.5">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 transition-all ${
                  idx === activeIndex
                    ? 'w-6 bg-[#bccca1]'
                    : 'w-2 bg-[#4a4e52] hover:bg-[#8f9287]'
                }`}
              />
            ))}
          </div>
        </footer>
      </div>
    </div>
  );
}

import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export interface LightboxMedia {
  title: string;
  subtitle: string;
  caption: string;
  imageUrl: string;
}

interface LightboxModalProps {
  media: LightboxMedia | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export function LightboxModal({ media, onClose, onPrev, onNext }: LightboxModalProps) {
  useEffect(() => {
    if (!media) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [media, onClose, onPrev, onNext]);

  if (!media) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={media.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D1009]/90 p-4 backdrop-blur-xs md:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#E6B85C]/30 bg-[#2A170D] text-[#FAF3E4] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#E6B85C]/15 px-5 py-3.5">
          <div className="min-w-0">
            <h3 className="truncate font-serif text-lg font-bold text-[#FAF3E4]">
              {media.title}
            </h3>
            <p className="truncate text-xs text-[#E6B85C]">{media.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo viewer"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E6B85C]/25 text-[#FAF3E4] hover:bg-[#3B2114] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="relative flex flex-1 items-center justify-center overflow-auto bg-[#1D1009] p-4">
          {onPrev && (
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-[#2A170D]/85 p-2.5 text-[#FAF3E4] hover:bg-[#3B2114] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
          )}

          <img
            src={media.imageUrl}
            alt={media.title}
            referrerPolicy="no-referrer"
            className="max-h-[68vh] w-auto rounded-lg object-contain"
          />

          {onNext && (
            <button
              type="button"
              onClick={onNext}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-[#2A170D]/85 p-2.5 text-[#FAF3E4] hover:bg-[#3B2114] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="border-t border-[#E6B85C]/15 px-5 py-3 text-xs leading-relaxed text-[#F3E8D2]/90">
          {media.caption}
        </div>
      </div>
    </div>
  );
}

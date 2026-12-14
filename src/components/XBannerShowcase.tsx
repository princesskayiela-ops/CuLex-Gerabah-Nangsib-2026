import React from 'react';
import { Maximize2 } from 'lucide-react';
import { CandiSilhouette, GununganWayangMotif, MegamendungDivider } from './CulturalMotifs';

interface XBannerShowcaseProps {
  onInspectBanner: () => void;
}

export function XBannerShowcase({ onInspectBanner }: XBannerShowcaseProps) {
  return (
    <section
      id="x-banner"
      className="bg-[#3B2114] text-[#FAF3E4]"
    >
      <MegamendungDivider />

      <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-3 text-xs font-medium tracking-wider text-[#E6B85C]">
            <span>Official Exhibition Display</span>
            <span aria-hidden="true">·</span>
            <span>Sekolah Global Mandiri</span>
          </div>

          <h2
            className="mt-3 font-serif text-3xl font-bold tracking-tight text-[#FAF3E4] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Cu.Lex Exhibition X-Banner
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#F3E8D2]/85 md:text-base">
            Our group&rsquo;s printed cultural exhibition X-Banner combining Gerabah Nangsib&rsquo;s
            history, step-by-step clay shaping process, Kasongan craft statistics, and our Cu.Lex
            team credits.
          </p>
        </div>

        {/* Exhibition Frame flanked by Javanese Cultural Motifs */}
        <div className="mt-10 flex flex-col items-center justify-center gap-8 lg:flex-row lg:items-center">
          <div className="hidden flex-col items-center gap-4 text-[#E6B85C]/70 lg:flex">
            <GununganWayangMotif className="h-36 w-24" />
            <span className="font-serif text-xs italic text-[#F3E8D2]/70">
              Wayang Gunungan Ornament
            </span>
          </div>

          <div className="relative w-full max-w-[340px] rounded-2xl border border-[#E6B85C]/35 bg-[#2A170D] p-3 shadow-2xl">
            <div className="overflow-hidden rounded-xl bg-[#FAF3E4]">
              <img
                src="/assets/aistudio/IMG_8375_799ca0b8.png"
                alt="Official Cu.Lex Gerabah Nangsib X-Banner featuring Gerabah's History, How To Make Gerabah Nangsib, Did You Know stats, Conclusion, and Members Almeera, Kayla, Saffanah, Alfi, Fikri, Ryu, Hafiz, Seanan"
                referrerPolicy="no-referrer"
                className="mx-auto max-h-[620px] w-full object-contain"
              />
            </div>

            <div className="mt-3 flex items-center justify-between gap-3 px-1">
              <div className="min-w-0 text-left">
                <p className="truncate font-serif text-sm font-semibold text-[#FAF3E4]">
                  Gerabah Nangsib X-Banner
                </p>
                <p className="truncate text-xs text-[#F3E8D2]/75">
                  Culture Exploration Monograph
                </p>
              </div>
              <button
                type="button"
                onClick={onInspectBanner}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#D49422] px-3 py-2 text-xs font-semibold text-[#2A170D] transition-colors hover:bg-[#E6B85C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF3E4] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Inspect Banner</span>
              </button>
            </div>
          </div>

          <div className="hidden flex-col items-center gap-4 text-[#E6B85C]/70 lg:flex">
            <CandiSilhouette className="h-24 w-44" />
            <span className="font-serif text-xs italic text-[#F3E8D2]/70">
              Javanese Candi Silhouette
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { ArrowDownRight, Music } from 'lucide-react';
import { CandiSilhouette, GununganWayangMotif } from './CulturalMotifs';

interface HeroSectionProps {
  onPlayJazzClick: () => void;
  isJazzPlaying: boolean;
}

export function HeroSection({ onPlayJazzClick, isJazzPlaying }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#3B2114] text-[#FAF3E4]"
    >
      {/* Subtle batik dot weave backdrop */}
      <div className="batik-kawung-strip pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1200px] px-5 pt-10 pb-12 md:px-8 md:pt-14 md:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Typographic Monument */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium tracking-wider text-[#E6B85C]">
                <span>Culture Exploration Journey</span>
                <span aria-hidden="true">·</span>
                <span>Kasongan, Bantul, Yogyakarta</span>
              </div>

              <h1
                className="mt-4 font-serif text-4xl font-bold leading-[1.08] tracking-tight text-[#FAF3E4] sm:text-5xl lg:text-[3.5rem]"
                style={{ textWrap: 'balance' }}
              >
                Cu.Lex: Gerabah Nangsib
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F3E8D2]/90 md:text-lg">
                Preserving nearly two centuries of Javanese clay craftsmanship—from household{' '}
                <em className="italic text-[#E6B85C]">kuwali</em> and{' '}
                <em className="italic text-[#E6B85C]">kendhil</em> to interactive pottery workshops
                and our cohort memories in Bantul.
              </p>

              {/* Required Member List */}
              <div className="mt-7 rounded-xl border border-[#E6B85C]/25 bg-[#2A170D]/70 p-4 sm:p-5">
                <p className="font-serif text-base font-semibold text-[#E6B85C]">
                  Our Members: Almeera, Saffannah, Kayla, Ryu, Fikri, Hafiz, Alfi, Seanan.
                </p>
                <p className="mt-1.5 text-xs text-[#F3E8D2]/75">
                  Sekolah Global Mandiri · Junior High Cu.Lex Heritage Documentation Team
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-lg bg-[#D49422] px-5 py-2.5 text-sm font-semibold text-[#2A170D] transition-colors hover:bg-[#E6B85C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF3E4] whitespace-nowrap shrink-0"
              >
                <span>Explore Gerabah Nangsib</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onPlayJazzClick}
                className="inline-flex items-center gap-2 rounded-lg border border-[#E6B85C]/40 bg-[#2A170D]/60 px-4 py-2.5 text-sm font-medium text-[#FAF3E4] transition-colors hover:border-[#E6B85C] hover:bg-[#2A170D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6B85C] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Music className="h-4 w-4 text-[#E6B85C]" aria-hidden="true" />
                <span>{isJazzPlaying ? 'Jazz Lounge Playing' : 'Play Calming Jazz'}</span>
              </button>
            </div>
          </div>

          {/* Right Cultural Framed Workshop Portrait */}
          <div className="relative flex flex-col lg:col-span-5">
            <div className="relative flex-1 overflow-hidden rounded-2xl border border-[#E6B85C]/30 bg-[#2A170D] p-2.5 shadow-xl">
              <div className="relative h-72 w-full overflow-hidden rounded-xl lg:h-full lg:min-h-[360px]">
                <img
                  src="/assets/aistudio/IMG_1825_53461190.jpeg"
                  alt="Cu.Lex members smiling in orange aprons during the Gerabah Nangsib clay molding session"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A170D]/85 via-transparent to-transparent" />
                <div className="absolute right-3 bottom-3 left-3 flex items-end justify-between gap-3">
                  <div>
                    <p className="font-serif text-sm font-semibold text-[#FAF3E4]">
                      Kasongan Pottery Pendopo
                    </p>
                    <p className="text-xs text-[#F3E8D2]/80">
                      Hands-on clay molding session · Yogyakarta
                    </p>
                  </div>
                  <GununganWayangMotif className="h-12 w-9 shrink-0 text-[#E6B85C]" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Cultural Facts Strip below Hero Split (from X-Banner heritage facts) */}
        <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#E6B85C]/20 pt-6 md:grid-cols-4 md:gap-6">
          <div>
            <p className="font-mono text-2xl font-semibold text-[#E6B85C] tabular-nums">c. 1800</p>
            <p className="mt-1 text-xs text-[#F3E8D2]/80">Origins during Diponegoro War</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold text-[#E6B85C] tabular-nums">80%</p>
            <p className="mt-1 text-xs text-[#F3E8D2]/80">Kasongan residents work as potters</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold text-[#E6B85C] tabular-nums">60% / 40%</p>
            <p className="mt-1 text-xs text-[#F3E8D2]/80">Export craft vs. domestic market</p>
          </div>
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="font-serif text-lg font-semibold text-[#FAF3E4]">Kasongan RT 03</p>
              <p className="mt-0.5 text-xs text-[#F3E8D2]/80">Bangunjiwo, Bantul, Yogyakarta</p>
            </div>
            <CandiSilhouette className="hidden h-12 w-24 shrink-0 text-[#E6B85C] sm:block" />
          </div>
        </div>
      </div>
    </section>
  );
}

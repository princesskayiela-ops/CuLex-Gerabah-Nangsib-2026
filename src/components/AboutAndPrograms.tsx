import React from 'react';
import { CandiSilhouette, GununganWayangMotif, MegamendungDivider } from './CulturalMotifs';

const PROGRAMS = [
  {
    index: '01',
    title: 'Pottery Making Workshops',
    subtitle: 'Teknik Putar & Teknik Cetak · 1–2 Hours',
    description:
      "Hands-on sessions guided by local instructors using both the potter's wheel (teknik putar) and molding (teknik cetak). Participants wear aprons, receive unlimited clay during the 1–2 hour session, and can take their creations home or leave them to be fired in the kiln.",
  },
  {
    index: '02',
    title: 'Pottery Painting & Batik',
    subtitle: 'Celengan, Canvases & Traditional Motifs',
    description:
      'Creative sessions focused on painting pre-made pottery, piggy banks (celengan), canvases, or applying traditional batik patterns onto clay and fabric.',
  },
  {
    index: '03',
    title: 'Village Industrial Tour',
    subtitle: 'Kasongan Craft Corridor · Bantul',
    description:
      'Guided tours exploring the broader Kasongan pottery craft village.',
  },
  {
    index: '04',
    title: 'Catering Services',
    subtitle: 'Paket Makan · Group & School Arrangements',
    description:
      'Meal packages (paket makan) can be arranged directly through the center for large groups and school trips.',
  },
];

export function AboutAndPrograms() {
  return (
    <div className="bg-[#FAF3E4] text-[#2A170D]">
      {/* Section 1: What's Gerabah Nangsib? */}
      <section id="about" className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-[#B24A28]">
              <span>01. Introduction</span>
              <span aria-hidden="true">·</span>
              <span>Lembaga Pendidikan Gerabah</span>
            </div>

            <h2
              className="mt-3 font-serif text-3xl font-bold tracking-tight text-[#3B2114] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              What's Gerabah Nangsib?
            </h2>

            <p className="mt-5 max-w-prose text-base leading-[1.8] text-[#3B2114]/90 md:text-[1.0625rem]">
              Nangsib Keramik is a prominent pottery workshop, showroom, and educational tourism
              center (edutourism) located in the famous Kasongan pottery village in Bantul,
              Yogyakarta. Beyond selling traditional and decorative clay crafts, it operates as a
              dedicated training institution (Lembaga Pendidikan Gerabah) for schools,
              organizations, and individual visitors.
            </p>

            <div className="mt-8 flex items-center gap-6 border-t border-[#3B2114]/15 pt-6">
              <GununganWayangMotif className="h-16 w-12 shrink-0 text-[#B24A28]" />
              <div className="text-sm leading-relaxed text-[#5C341E]">
                <p className="font-serif font-semibold text-[#3B2114]">
                  Craftsmanship Meets Cultural Education
                </p>
                <p className="mt-0.5 text-xs text-[#5C341E]/85">
                  Rooted in Javanese Wayang &amp; Candi heritage, welcoming student expeditions like
                  Cu.Lex to shape living clay by hand.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#3B2114]/15 bg-[#F3E8D2] p-2.5 shadow-sm">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                <img
                  src="/assets/aistudio/IMG_1987_1bbf7b30.jpeg"
                  alt="Students seated on woven mats inside the Gerabah Nangsib timber pendopo pavilion"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="px-2 pt-2.5 pb-1 font-serif text-xs italic text-[#5C341E]">
                Fig. 1 — Inside the Nangsib Keramik pendopo hall during the Cu.Lex edutourism workshop.
              </p>
            </div>
          </div>
        </div>
      </section>

      <MegamendungDivider />

      {/* Section 2: The Programs and Activities */}
      <section id="programs" className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
        <div className="flex flex-col justify-between gap-4 border-b border-[#3B2114]/15 pb-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-[#B24A28]">
              <span>02. Workshop Curriculum</span>
              <span aria-hidden="true">·</span>
              <span>Kasongan Edutourism</span>
            </div>
            <h2
              className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#3B2114] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              The Programs and Activities
            </h2>
          </div>
          <CandiSilhouette className="h-14 w-28 shrink-0 text-[#B24A28]/70" />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROGRAMS.map((program) => (
            <article
              key={program.index}
              className="flex flex-col justify-between rounded-2xl border border-[#3B2114]/15 bg-[#F3E8D2]/65 p-6 transition-colors hover:bg-[#F3E8D2]"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono text-sm font-semibold text-[#B24A28] tabular-nums">
                    {program.index}
                  </span>
                  <span className="text-xs font-medium text-[#5C341E]/80">{program.subtitle}</span>
                </div>
                <h3 className="mt-3 font-serif text-xl font-bold text-[#3B2114]">
                  {program.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#3B2114]/85 md:text-[0.9375rem]">
                  {program.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

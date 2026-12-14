import React, { useState } from 'react';
import { MegamendungDivider, VesselKey, VesselPlateSvg } from './CulturalMotifs';

interface VesselInfo {
  key: VesselKey;
  name: string;
  english: string;
  use: string;
}

const TRADITIONAL_VESSELS: VesselInfo[] = [
  {
    key: 'kuwali',
    name: 'Kuwali',
    english: 'Cooking pots',
    use: 'Wide-bellied earthen pots crafted from local Kasongan clay for slow simmering traditional Javanese dishes over hearth embers.',
  },
  {
    key: 'pengaron',
    name: 'Pengaron',
    english: 'Large water vessels',
    use: 'Generous open-rimmed clay basins used in Javanese households to store cool drinking water and wash ingredients.',
  },
  {
    key: 'kendhil',
    name: 'Kendhil',
    english: 'Small cooking pots',
    use: 'Rounded, narrow-necked clay vessels treasured for cooking herbal jamu, rice, and aromatic curries.',
  },
  {
    key: 'anglo',
    name: 'Anglo',
    english: 'Clay stoves',
    use: 'Portable terracotta charcoal braziers with lower air vents that have powered Javanese kitchens for generations.',
  },
  {
    key: 'cowek',
    name: 'Cowék',
    english: 'Grinding bowls',
    use: 'Shallow, textured clay mortars paired with an ulekan pestle for grinding fresh sambal, spices, and herbs.',
  },
];

export function HistorySection() {
  const [selectedVessel, setSelectedVessel] = useState<VesselKey>('kuwali');
  const activeVessel =
    TRADITIONAL_VESSELS.find((v) => v.key === selectedVessel) ?? TRADITIONAL_VESSELS[0];

  return (
    <section id="history" className="bg-[#F3E8D2]/70 text-[#2A170D]">
      <MegamendungDivider />

      <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Main Editorial Narrative (70%) */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-[#B24A28]">
              <span>03. Heritage Monograph</span>
              <span aria-hidden="true">·</span>
              <span>1800 to Present</span>
            </div>

            <h2
              className="mt-3 font-serif text-3xl font-bold tracking-tight text-[#3B2114] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              History of Gerabah Nangsib
            </h2>

            <div className="mt-7 space-y-6 text-base leading-[1.82] text-[#3B2114]/90">
              <div className="border-b border-[#3B2114]/15 pb-6">
                <p className="mb-2 font-mono text-xs font-semibold text-[#B24A28] tabular-nums">
                  c. 1800 · Diponegoro War Era
                </p>
                <p className="first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-bold first-letter:leading-none first-letter:text-[#B24A28]">
                  The story begins with the processing of local clay around 1800, during the
                  Diponegoro War, to meet daily household needs—producing items such as{' '}
                  <em className="italic font-medium text-[#3B2114]">kuwali</em> (cooking pots),{' '}
                  <em className="italic font-medium text-[#3B2114]">pengaron</em> (large water
                  vessels), <em className="italic font-medium text-[#3B2114]">kendhil</em> (small
                  cooking pots), <em className="italic font-medium text-[#3B2114]">anglo</em> (clay
                  stoves), and <em className="italic font-medium text-[#3B2114]">cowék</em>{' '}
                  (grinding bowls).
                </p>
              </div>

              <div className="border-b border-[#3B2114]/15 pb-6">
                <p className="mb-2 font-mono text-xs font-semibold text-[#B24A28] tabular-nums">
                  1930s · Decorative Craft &amp; Artistic Revival
                </p>
                <p>
                  In the 1930s, figures like Jembuk initiated a shift from purely functional
                  household items toward decorative crafts. This transition was further bolstered by
                  artists and academics, including Sapto Hoedojo, S.P. Gustami, and the Indonesian
                  Institute of the Arts (ISI) Yogyakarta. Notably, the artisans have preserved
                  traditional manual techniques—such as pinching, coiling, simple wheel-throwing,
                  and the application of clay decorative elements—as well as traditional firing
                  methods using natural materials like straw and rice husks.
                </p>
              </div>

              <div>
                <p className="mb-2 font-mono text-xs font-semibold text-[#B24A28] tabular-nums">
                  Today · Kasongan RT 03 Edutourism Center
                </p>
                <p>
                  Today, &ldquo;Gerabah Nangsib&rdquo; serves as a hub for education and training.
                  Located in Kasongan RT 03, Bangunjiwo, Bantul, it operates as an institution for
                  pottery instruction and functions as an educational tourism site managed by the
                  artisan family, represented by Dicky Bisma Saputra. The facility welcomes visitors
                  and offers training sessions, catering to groups ranging from school students to
                  university students conducting comparative studies.
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Traditional Vessel Exhibition Plate (30%) */}
          <aside className="lg:col-span-5">
            <div className="rounded-2xl border border-[#3B2114]/15 bg-[#FAF3E4] p-6 shadow-sm">
              <div className="flex items-center justify-between gap-2 border-b border-[#3B2114]/12 pb-3">
                <h3 className="font-serif text-lg font-bold text-[#3B2114]">
                  Traditional Clay Vessels
                </h3>
                <span className="font-mono text-xs text-[#5C341E]">5 Heritage Forms</span>
              </div>

              {/* Vessel Selector Tabs */}
              <div
                className="mt-4 flex flex-wrap gap-1.5"
                role="tablist"
                aria-label="Traditional Kasongan clay vessels"
              >
                {TRADITIONAL_VESSELS.map((vessel) => {
                  const active = vessel.key === selectedVessel;
                  return (
                    <button
                      key={vessel.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedVessel(vessel.key)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#3B2114] text-[#FAF3E4]'
                          : 'bg-[#F3E8D2] text-[#5C341E] hover:bg-[#E7D8BC]'
                      }`}
                    >
                      {vessel.name}
                    </button>
                  );
                })}
              </div>

              {/* Active Vessel Illustration & Description */}
              <div className="mt-5 flex flex-col items-center rounded-xl border border-[#3B2114]/10 bg-[#F3E8D2]/50 p-6 text-center">
                <VesselPlateSvg
                  vessel={activeVessel.key}
                  className="h-32 w-32 text-[#B24A28]"
                />
                <p className="mt-3 font-serif text-xl font-bold italic text-[#3B2114]">
                  {activeVessel.name}
                </p>
                <p className="text-xs font-medium text-[#B24A28]">{activeVessel.english}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#5C341E]">{activeVessel.use}</p>
              </div>

              <div className="mt-5 overflow-hidden rounded-xl border border-[#3B2114]/10">
                <img
                  src="/assets/aistudio/IMG_1949_3b194a4d.jpeg"
                  alt="Artisan instructor explaining Gerabah Nangsib history and clay techniques to Cu.Lex students"
                  referrerPolicy="no-referrer"
                  className="aspect-[16/10] w-full object-cover"
                />
                <p className="bg-[#F3E8D2]/70 px-3 py-2 font-serif text-xs italic text-[#5C341E]">
                  Fig. 2 — Artisan briefing inside Nangsib Pottery Hall before hands-on shaping.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

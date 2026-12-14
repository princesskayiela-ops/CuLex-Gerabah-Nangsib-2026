import React from 'react';

export function GununganWayangMotif({ className = 'w-20 h-28' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 170"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer Gunungan / Kayon silhouette */}
      <path
        d="M60 6C48 26 24 58 14 96C8 118 16 142 30 156H90C104 142 112 118 106 96C96 58 72 26 60 6Z"
        fill="currentColor"
        fillOpacity="0.12"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M60 18C50 35 31 63 23 95C19 113 24 134 36 146H84C96 134 101 113 97 95C89 63 70 35 60 18Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeDasharray="3 3"
      />
      {/* Central Tree of Life (Kalpataru) */}
      <path d="M60 32V144" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M60 58C48 52 40 44 37 36M60 58C72 52 80 44 83 36M60 80C44 74 34 65 29 55M60 80C76 74 86 65 91 55M60 104C42 98 30 89 24 78M60 104C78 98 90 89 96 78"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Traditional Javanese pavilion gate base */}
      <rect x="44" y="122" width="32" height="22" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M40 122L60 110L80 122" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="60" cy="48" r="3.5" fill="currentColor" />
    </svg>
  );
}

export function CandiSilhouette({ className = 'w-44 h-24' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Main Central Candi Spire (Prambanan-inspired) */}
      <path
        d="M110 8L117 24H103L110 8ZM101 26H119L124 42H96L101 26ZM93 44H127L134 62H86L93 44ZM82 64H138L146 86H74L82 64Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Left Secondary Candi */}
      <path
        d="M52 34L57 46H47L52 34ZM44 48H60L64 62H40L44 48ZM37 64H67L72 86H32L37 64Z"
        fill="currentColor"
        fillOpacity="0.1"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Right Secondary Candi */}
      <path
        d="M168 34L173 46H163L168 34ZM160 48H176L180 62H156L160 48ZM153 64H183L188 86H148L153 64Z"
        fill="currentColor"
        fillOpacity="0.1"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Temple Platform Base & Steps */}
      <rect x="20" y="86" width="180" height="8" rx="1" fill="currentColor" fillOpacity="0.2" />
      <rect x="10" y="94" width="200" height="6" rx="1" fill="currentColor" fillOpacity="0.3" />
      <rect x="103" y="68" width="14" height="18" fill="currentColor" fillOpacity="0.28" />
    </svg>
  );
}

export function MegamendungDivider({ className = 'w-full h-10' }: { className?: string }) {
  return (
    <div className="w-full overflow-hidden py-2" aria-hidden="true">
      <svg
        viewBox="0 0 1200 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        preserveAspectRatio="none"
      >
        <path
          d="M0 24C40 24 55 10 95 10C135 10 150 32 195 32C240 32 255 12 300 12C345 12 365 30 410 30C455 30 475 10 520 10C565 10 580 28 600 28C620 28 635 10 680 10C725 10 745 30 790 30C835 30 855 12 900 12C945 12 960 32 1005 32C1050 32 1065 10 1105 10C1145 10 1160 24 1200 24"
          stroke="#B24A28"
          strokeOpacity="0.28"
          strokeWidth="2"
        />
        <path
          d="M0 30C45 30 65 18 105 18C145 18 165 38 205 38C245 38 265 20 310 20C355 20 375 36 420 36C465 36 485 18 530 18C575 18 590 34 600 34C610 34 625 18 670 18C715 18 735 36 780 36C825 36 845 20 890 20C935 20 955 38 995 38C1035 38 1055 18 1095 18C1135 18 1155 30 1200 30"
          stroke="#C88A20"
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
        <circle cx="600" cy="22" r="5" fill="#B24A28" fillOpacity="0.35" />
        <circle cx="580" cy="22" r="2.5" fill="#C88A20" fillOpacity="0.5" />
        <circle cx="620" cy="22" r="2.5" fill="#C88A20" fillOpacity="0.5" />
      </svg>
    </div>
  );
}

export type VesselKey = 'kuwali' | 'pengaron' | 'kendhil' | 'anglo' | 'cowek';

export function VesselPlateSvg({ vessel, className = 'w-28 h-28' }: { vessel: VesselKey; className?: string }) {
  switch (vessel) {
    case 'kuwali':
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <ellipse cx="60" cy="36" rx="28" ry="8" stroke="currentColor" strokeWidth="2.2" fill="currentColor" fillOpacity="0.1" />
          <path
            d="M32 36C24 52 24 76 38 88C46 95 74 95 82 88C96 76 96 52 88 36"
            stroke="currentColor"
            strokeWidth="2.4"
            fill="currentColor"
            fillOpacity="0.14"
          />
          <path d="M27 52C20 52 18 60 26 62M93 52C100 52 102 60 94 62" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'pengaron':
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <ellipse cx="60" cy="28" rx="30" ry="9" stroke="currentColor" strokeWidth="2.2" fill="currentColor" fillOpacity="0.1" />
          <path
            d="M30 28C22 46 28 84 42 96H78C92 84 98 46 90 28"
            stroke="currentColor"
            strokeWidth="2.4"
            fill="currentColor"
            fillOpacity="0.14"
          />
          <path d="M31 50C48 56 72 56 89 50" stroke="currentColor" strokeWidth="1.4" strokeDasharray="4 3" />
        </svg>
      );
    case 'kendhil':
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <ellipse cx="60" cy="38" rx="18" ry="6" stroke="currentColor" strokeWidth="2.2" fill="currentColor" fillOpacity="0.12" />
          <path
            d="M42 38C40 46 26 56 28 74C30 88 44 96 60 96C76 96 90 88 92 74C94 56 80 46 78 38"
            stroke="currentColor"
            strokeWidth="2.4"
            fill="currentColor"
            fillOpacity="0.15"
          />
          <path d="M44 30C48 22 72 22 76 30" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'anglo':
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <path d="M30 34H90L84 96H36L30 34Z" stroke="currentColor" strokeWidth="2.4" fill="currentColor" fillOpacity="0.14" />
          <ellipse cx="60" cy="34" rx="30" ry="7" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.1" />
          <path d="M48 96V70C48 62 72 62 72 70V96" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.2" />
          <circle cx="42" cy="48" r="2.5" fill="currentColor" />
          <circle cx="78" cy="48" r="2.5" fill="currentColor" />
        </svg>
      );
    case 'cowek':
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <ellipse cx="60" cy="62" rx="40" ry="13" stroke="currentColor" strokeWidth="2.2" fill="currentColor" fillOpacity="0.12" />
          <path
            d="M20 62C22 82 38 92 60 92C82 92 98 82 100 62"
            stroke="currentColor"
            strokeWidth="2.4"
            fill="currentColor"
            fillOpacity="0.16"
          />
          {/* Ulekan stone/clay pestle */}
          <path
            d="M46 58C46 53 54 52 60 55L76 42C80 39 85 43 82 47L66 62C60 66 46 64 46 58Z"
            fill="currentColor"
            fillOpacity="0.28"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>
      );
  }
}

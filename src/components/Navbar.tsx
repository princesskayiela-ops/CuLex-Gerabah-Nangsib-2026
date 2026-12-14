import React from 'react';
import { Camera } from 'lucide-react';

interface NavbarProps {
  onDropMemoryClick: () => void;
}

export function Navbar({ onDropMemoryClick }: NavbarProps) {
  return (
    <header className="w-full border-b border-[#3B2114]/15 bg-[#FAF3E4]">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-5 py-4 md:gap-8 md:px-8">
        {/* Zone 1: Brand wordmark only */}
        <a
          href="#top"
          className="font-serif text-xl font-bold tracking-tight text-[#3B2114] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B24A28]"
        >
          Cu.Lex
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#5C341E]"
        >
          <a
            href="#about"
            className="whitespace-nowrap shrink-0 hover:text-[#B24A28] hover:underline underline-offset-4 transition-colors"
          >
            About
          </a>
          <a
            href="#programs"
            className="whitespace-nowrap shrink-0 hover:text-[#B24A28] hover:underline underline-offset-4 transition-colors"
          >
            Programs
          </a>
          <a
            href="#history"
            className="whitespace-nowrap shrink-0 hover:text-[#B24A28] hover:underline underline-offset-4 transition-colors"
          >
            History
          </a>
          <a
            href="#memories"
            className="whitespace-nowrap shrink-0 hover:text-[#B24A28] hover:underline underline-offset-4 transition-colors"
          >
            Memories
          </a>
          <a
            href="#x-banner"
            className="whitespace-nowrap shrink-0 hover:text-[#B24A28] hover:underline underline-offset-4 transition-colors"
          >
            X-Banner
          </a>
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onDropMemoryClick}
            className="inline-flex items-center gap-2 rounded-lg bg-[#B24A28] px-4 py-2 text-xs font-semibold text-[#FAF3E4] shadow-sm transition-colors hover:bg-[#933A1D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B2114] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Camera className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Drop Memory</span>
          </button>
        </div>
      </div>

      {/* Mobile compact single-row nav strip */}
      <nav
        aria-label="Mobile section links"
        className="flex md:hidden items-center gap-4 overflow-x-auto border-t border-[#3B2114]/10 px-5 py-2.5 text-xs font-medium text-[#5C341E]"
      >
        <a href="#about" className="whitespace-nowrap shrink-0 hover:text-[#B24A28]">
          About
        </a>
        <a href="#programs" className="whitespace-nowrap shrink-0 hover:text-[#B24A28]">
          Programs
        </a>
        <a href="#history" className="whitespace-nowrap shrink-0 hover:text-[#B24A28]">
          History
        </a>
        <a href="#memories" className="whitespace-nowrap shrink-0 hover:text-[#B24A28]">
          Memories
        </a>
        <a href="#x-banner" className="whitespace-nowrap shrink-0 hover:text-[#B24A28]">
          X-Banner
        </a>
      </nav>
    </header>
  );
}

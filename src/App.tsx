import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, SkipForward, X } from 'lucide-react';
import { CalmingJazzEngine } from './audio/jazzEngine';
import {
  JAZZ_TRACKS,
  formatTrackTime,
  getNextTrackIndex,
  getPrevTrackIndex,
} from './audio/jazzTracks';
import { AboutAndPrograms } from './components/AboutAndPrograms';
import { BelovedMemoriesStudio } from './components/BelovedMemoriesStudio';
import { HeroSection } from './components/HeroSection';
import { HistorySection } from './components/HistorySection';
import { JazzLoungePlayer } from './components/JazzLoungePlayer';
import { LightboxMedia, LightboxModal } from './components/LightboxModal';
import { Navbar } from './components/Navbar';
import { XBannerShowcase } from './components/XBannerShowcase';
import {
  MemoryItem,
  SEED_MEMORIES,
  parseStoredCustomMemories,
} from './utils/memoryStudio';

const STORAGE_KEY = 'culex_nangsib_custom_memories_v1';

export default function App() {
  const [customMemories, setCustomMemories] = useState<MemoryItem[]>(() => {
    if (typeof window === 'undefined') return [];
    return parseStoredCustomMemories(window.localStorage.getItem(STORAGE_KEY));
  });
  const [isDropOpen, setIsDropOpen] = useState(false);

  // Lightbox state (supports memory sequence or standalone X-Banner)
  const [activeMemoryId, setActiveMemoryId] = useState<string | null>(null);
  const [isBannerLightboxOpen, setIsBannerLightboxOpen] = useState(false);

  // Calming Jazz Audio State
  const engineRef = useRef<CalmingJazzEngine | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [volume, setVolume] = useState(0.55);
  const [isMuted, setIsMuted] = useState(false);
  const [miniPlayerDismissed, setMiniPlayerDismissed] = useState(false);

  const allMemories = [...customMemories, ...SEED_MEMORIES];

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(customMemories));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [customMemories]);

  // Clean up Web Audio context on unmount
  useEffect(() => {
    return () => {
      engineRef.current?.dispose();
    };
  }, []);

  // Track elapsed playback timer & auto-advance calmly
  useEffect(() => {
    if (!isPlaying) return;
    const activeTrack = JAZZ_TRACKS[trackIndex] ?? JAZZ_TRACKS[0];
    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        if (prev + 1 >= activeTrack.durationSeconds) {
          const nextIdx = getNextTrackIndex(trackIndex, JAZZ_TRACKS.length);
          setTrackIndex(nextIdx);
          engineRef.current?.start(nextIdx);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isPlaying, trackIndex]);

  const getEngine = () => {
    if (!engineRef.current) {
      engineRef.current = new CalmingJazzEngine();
      engineRef.current.setVolume(isMuted ? 0 : volume);
    }
    return engineRef.current;
  };

  const handleTogglePlay = () => {
    const engine = getEngine();
    if (isPlaying) {
      engine.stop();
      setIsPlaying(false);
    } else {
      setMiniPlayerDismissed(false);
      engine.setVolume(isMuted ? 0 : volume);
      engine.start(trackIndex);
      setIsPlaying(true);
    }
  };

  const handleSelectTrack = (index: number) => {
    const engine = getEngine();
    setTrackIndex(index);
    setElapsedSeconds(0);
    setMiniPlayerDismissed(false);
    engine.setVolume(isMuted ? 0 : volume);
    engine.start(index);
    setIsPlaying(true);
  };

  const handlePrevTrack = () => {
    handleSelectTrack(getPrevTrackIndex(trackIndex, JAZZ_TRACKS.length));
  };

  const handleNextTrack = () => {
    handleSelectTrack(getNextTrackIndex(trackIndex, JAZZ_TRACKS.length));
  };

  const handleVolumeChange = (nextVal: number) => {
    setVolume(nextVal);
    const mutedNow = nextVal === 0;
    setIsMuted(mutedNow);
    engineRef.current?.setVolume(nextVal);
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    engineRef.current?.setVolume(nextMuted ? 0 : volume);
  };

  const handleDropMemoryJump = () => {
    setIsDropOpen(true);
    const section = document.getElementById('memories');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAddMemory = (item: MemoryItem) => {
    setCustomMemories((prev) => [item, ...prev]);
  };

  const handleDeleteCustomMemory = (id: string) => {
    setCustomMemories((prev) => prev.filter((item) => item.id !== id));
    if (activeMemoryId === id) {
      setActiveMemoryId(null);
    }
  };

  const activeMemoryIdx = activeMemoryId
    ? allMemories.findIndex((m) => m.id === activeMemoryId)
    : -1;
  const activeMemory = activeMemoryIdx >= 0 ? allMemories[activeMemoryIdx] : null;

  let lightboxMedia: LightboxMedia | null = null;
  if (isBannerLightboxOpen) {
    lightboxMedia = {
      title: 'Cu.Lex: Gerabah Nangsib — Official X-Banner',
      subtitle: 'Culture Exploration Exhibition Display · Sekolah Global Mandiri',
      caption:
        "Complete X-Banner featuring Gerabah's History, How To Make Gerabah Nangsib, Kasongan Craft Statistics, Conclusion, and Team Members.",
      imageUrl: '/assets/aistudio/IMG_8375_799ca0b8.png',
    };
  } else if (activeMemory) {
    lightboxMedia = {
      title: activeMemory.title,
      subtitle: `${activeMemory.dateLabel} · By ${activeMemory.photographer}`,
      caption: activeMemory.caption,
      imageUrl: activeMemory.imageUrl,
    };
  }

  const activeTrack = JAZZ_TRACKS[trackIndex] ?? JAZZ_TRACKS[0];

  return (
    <div className="min-h-screen bg-[#FAF3E4] text-[#2A170D]">
      <Navbar onDropMemoryClick={handleDropMemoryJump} />

      <main>
        <HeroSection
          onPlayJazzClick={handleTogglePlay}
          isJazzPlaying={isPlaying}
        />

        <AboutAndPrograms />

        <HistorySection />

        <BelovedMemoriesStudio
          memories={allMemories}
          onAddMemory={handleAddMemory}
          onDeleteCustomMemory={handleDeleteCustomMemory}
          onOpenLightbox={(item) => {
            setIsBannerLightboxOpen(false);
            setActiveMemoryId(item.id);
          }}
          isDropOpen={isDropOpen}
          onToggleDropOpen={setIsDropOpen}
        />

        <JazzLoungePlayer
          isPlaying={isPlaying}
          trackIndex={trackIndex}
          elapsedSeconds={elapsedSeconds}
          volume={volume}
          isMuted={isMuted}
          onTogglePlay={handleTogglePlay}
          onSelectTrack={handleSelectTrack}
          onPrevTrack={handlePrevTrack}
          onNextTrack={handleNextTrack}
          onVolumeChange={handleVolumeChange}
          onToggleMute={handleToggleMute}
        />

        <XBannerShowcase
          onInspectBanner={() => {
            setActiveMemoryId(null);
            setIsBannerLightboxOpen(true);
          }}
        />
      </main>

      <footer className="border-t border-[#E6B85C]/20 bg-[#2A170D] text-[#F3E8D2]/85">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-4 px-5 py-8 text-xs md:flex-row md:items-center md:px-8">
          <div>
            <p className="font-serif text-sm font-semibold text-[#FAF3E4]">
              Cu.Lex: Gerabah Nangsib
            </p>
            <p className="mt-1 text-[#F3E8D2]/70">
              Our Members: Almeera, Saffannah, Kayla, Ryu, Fikri, Hafiz, Alfi, Seanan.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-[#F3E8D2]/75">
            <a href="#about" className="hover:text-[#E6B85C]">
              About
            </a>
            <a href="#programs" className="hover:text-[#E6B85C]">
              Programs
            </a>
            <a href="#history" className="hover:text-[#E6B85C]">
              History
            </a>
            <a href="#memories" className="hover:text-[#E6B85C]">
              Our Beloved Memories
            </a>
            <a href="#x-banner" className="hover:text-[#E6B85C]">
              X-Banner
            </a>
          </div>
        </div>
      </footer>

      {/* Compact Floating Mini-Player when actively listening (<= 52px height) */}
      {isPlaying && !miniPlayerDismissed && (
        <aside
          aria-label="Active jazz mini player"
          className="fixed right-4 bottom-4 z-40 flex h-12 max-w-[320px] items-center gap-2.5 rounded-xl border border-[#E6B85C]/40 bg-[#2A170D]/95 px-3 text-[#FAF3E4] shadow-xl backdrop-blur-xs"
        >
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label="Pause music"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#D49422] text-[#2A170D] hover:bg-[#E6B85C] cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          <div className="min-w-0 flex-1">
            <p className="truncate font-serif text-xs font-semibold text-[#FAF3E4]">
              {activeTrack.title}
            </p>
            <p className="font-mono text-[10px] text-[#E6B85C] tabular-nums">
              {formatTrackTime(elapsedSeconds)} · {activeTrack.mood}
            </p>
          </div>

          <button
            type="button"
            onClick={handleNextTrack}
            aria-label="Next song"
            className="rounded p-1 text-[#F3E8D2]/80 hover:text-[#E6B85C] cursor-pointer"
          >
            <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMiniPlayerDismissed(true)}
            aria-label="Minimize music bar"
            className="rounded p-1 text-[#F3E8D2]/60 hover:text-[#FAF3E4] cursor-pointer"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </aside>
      )}

      <LightboxModal
        media={lightboxMedia}
        onClose={() => {
          setActiveMemoryId(null);
          setIsBannerLightboxOpen(false);
        }}
        onPrev={
          !isBannerLightboxOpen && activeMemoryIdx >= 0
            ? () => {
                const prevIdx =
                  (activeMemoryIdx - 1 + allMemories.length) % allMemories.length;
                setActiveMemoryId(allMemories[prevIdx].id);
              }
            : undefined
        }
        onNext={
          !isBannerLightboxOpen && activeMemoryIdx >= 0
            ? () => {
                const nextIdx = (activeMemoryIdx + 1) % allMemories.length;
                setActiveMemoryId(allMemories[nextIdx].id);
              }
            : undefined
        }
      />
    </div>
  );
}

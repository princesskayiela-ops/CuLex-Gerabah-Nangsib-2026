import React from 'react';
import { Disc3, Pause, Play, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react';
import { JAZZ_TRACKS, formatTrackTime } from '../audio/jazzTracks';

interface JazzLoungePlayerProps {
  isPlaying: boolean;
  trackIndex: number;
  elapsedSeconds: number;
  volume: number;
  isMuted: boolean;
  onTogglePlay: () => void;
  onSelectTrack: (index: number) => void;
  onPrevTrack: () => void;
  onNextTrack: () => void;
  onVolumeChange: (val: number) => void;
  onToggleMute: () => void;
}

export function JazzLoungePlayer({
  isPlaying,
  trackIndex,
  elapsedSeconds,
  volume,
  isMuted,
  onTogglePlay,
  onSelectTrack,
  onPrevTrack,
  onNextTrack,
  onVolumeChange,
  onToggleMute,
}: JazzLoungePlayerProps) {
  const activeTrack = JAZZ_TRACKS[trackIndex] ?? JAZZ_TRACKS[0];
  const progressPct = Math.min(
    100,
    Math.round((elapsedSeconds / activeTrack.durationSeconds) * 100)
  );

  return (
    <section
      id="music-lounge"
      aria-label="Calming Jazz Studio Player"
      className="bg-[#F3E8D2]/80 text-[#2A170D]"
    >
      <div className="mx-auto max-w-[1200px] px-5 py-12 md:px-8 md:py-16">
        <div className="rounded-2xl border border-[#3B2114]/15 bg-[#3B2114] p-6 text-[#FAF3E4] shadow-md md:p-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Turntable & Active Song Controls */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-[#E6B85C]">
                <span>Studio Listening Corner</span>
                <span aria-hidden="true">·</span>
                <span>Calming Smooth Jazz</span>
              </div>

              <div className="mt-4 flex items-center gap-4">
                <div
                  className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#E6B85C]/40 bg-[#2A170D] text-[#E6B85C] ${
                    isPlaying ? 'animate-spin' : ''
                  }`}
                  style={{ animationDuration: '9s' }}
                  aria-hidden="true"
                >
                  <Disc3 className="h-9 w-9" />
                </div>
                <div className="min-w-0">
                  <h2 className="truncate font-serif text-2xl font-bold text-[#FAF3E4]">
                    {activeTrack.title}
                  </h2>
                  <p className="mt-0.5 truncate text-xs text-[#F3E8D2]/80">
                    {activeTrack.subtitle} · {activeTrack.mood} · {activeTrack.bpm} BPM
                  </p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-6">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#2A170D]">
                  <div
                    className="h-full rounded-full bg-[#D49422] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <div className="mt-1.5 flex items-center justify-between font-mono text-xs text-[#F3E8D2]/75 tabular-nums">
                  <span>{formatTrackTime(elapsedSeconds)}</span>
                  <span>{formatTrackTime(activeTrack.durationSeconds)}</span>
                </div>
              </div>

              {/* Transport & Volume Controls */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onPrevTrack}
                    aria-label="Previous jazz song"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E6B85C]/30 bg-[#2A170D] text-[#FAF3E4] hover:border-[#E6B85C] cursor-pointer"
                  >
                    <SkipBack className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={onTogglePlay}
                    aria-label={isPlaying ? 'Pause calming jazz' : 'Play calming jazz'}
                    className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#D49422] px-5 text-xs font-semibold text-[#2A170D] transition-colors hover:bg-[#E6B85C] cursor-pointer"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="h-4 w-4" aria-hidden="true" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4" aria-hidden="true" />
                        <span>Play Jazz</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={onNextTrack}
                    aria-label="Next jazz song"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E6B85C]/30 bg-[#2A170D] text-[#FAF3E4] hover:border-[#E6B85C] cursor-pointer"
                  >
                    <SkipForward className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={onToggleMute}
                    aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                    className="rounded-lg p-2 text-[#E6B85C] hover:bg-[#2A170D] cursor-pointer"
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Volume2 className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                  <label htmlFor="jazz-volume-slider" className="sr-only">
                    Jazz lounge volume
                  </label>
                  <input
                    id="jazz-volume-slider"
                    type="range"
                    min={0}
                    max={100}
                    value={isMuted ? 0 : Math.round(volume * 100)}
                    onChange={(e) => onVolumeChange(Number(e.target.value) / 100)}
                    className="h-1.5 w-24 accent-[#D49422] cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Calming Track Selection Playlist */}
            <div className="lg:col-span-6">
              <p className="mb-3 text-xs font-medium tracking-wider text-[#E6B85C]">
                Select a Calming Song
              </p>
              <div className="space-y-2">
                {JAZZ_TRACKS.map((track, idx) => {
                  const selected = idx === trackIndex;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => onSelectTrack(idx)}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#E6B85C] bg-[#2A170D] text-[#FAF3E4]'
                          : 'border-[#E6B85C]/15 bg-[#2A170D]/45 text-[#F3E8D2]/85 hover:border-[#E6B85C]/40 hover:bg-[#2A170D]/80'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="font-mono text-xs text-[#E6B85C] tabular-nums">
                          0{idx + 1}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate font-serif text-sm font-semibold">
                            {track.title}
                          </p>
                          <p className="truncate text-xs text-[#F3E8D2]/70">
                            {track.subtitle} · {track.mood}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-xs text-[#E6B85C]/90 tabular-nums shrink-0">
                        {formatTrackTime(track.durationSeconds)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

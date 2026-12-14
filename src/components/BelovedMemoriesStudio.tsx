import React, { useRef, useState } from 'react';
import { ImagePlus, Plus, Trash2, Upload, X } from 'lucide-react';
import {
  FrameStyle,
  MemoryFilter,
  MemoryItem,
  createMemoryItem,
  filterMemories,
  validateMemoryDraft,
} from '../utils/memoryStudio';

interface BelovedMemoriesStudioProps {
  memories: MemoryItem[];
  onAddMemory: (item: MemoryItem) => void;
  onDeleteCustomMemory: (id: string) => void;
  onOpenLightbox: (item: MemoryItem) => void;
  isDropOpen: boolean;
  onToggleDropOpen: (open: boolean) => void;
}

const FRAME_CLASSES: Record<FrameStyle, string> = {
  batik: 'border-[#B24A28]/35 bg-[#F3E8D2] p-3 shadow-sm',
  polaroid: 'border-[#3B2114]/15 bg-[#FFFDF9] p-3 pb-5 shadow-sm',
  archival: 'border-[#3B2114]/25 bg-[#FAF3E4] p-2.5 shadow-sm',
};

const QUICK_REELS = [
  { label: 'Clay Molding Row', url: '/assets/aistudio/IMG_1826_aff8a1ae.jpeg' },
  { label: 'Courtyard Arrival', url: '/assets/aistudio/IMG_1971_c221b636.jpeg' },
  { label: 'Pendopo Hall', url: '/assets/aistudio/IMG_1956_9b32b0e0.jpeg' },
];

export function BelovedMemoriesStudio({
  memories,
  onAddMemory,
  onDeleteCustomMemory,
  onOpenLightbox,
  isDropOpen,
  onToggleDropOpen,
}: BelovedMemoriesStudioProps) {
  const [filter, setFilter] = useState<MemoryFilter>('all');
  const [title, setTitle] = useState('');
  const [photographer, setPhotographer] = useState('');
  const [caption, setCaption] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [imagePreviewName, setImagePreviewName] = useState('');
  const [frameStyle, setFrameStyle] = useState<FrameStyle>('batik');
  const [isDragging, setIsDragging] = useState(false);
  const [errors, setErrors] = useState<{ title?: string; photographer?: string; imageUrl?: string }>({});
  const [successNote, setSuccessNote] = useState('');

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const visibleMemories = filterMemories(memories, filter);
  const customCount = memories.filter((m) => m.isCustomDrop).length;

  const handleFileSelected = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({ ...prev, imageUrl: 'Please choose an image file (JPG, PNG, WebP).' }));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUrl(reader.result);
        setImagePreviewName(file.name);
        setErrors((prev) => ({ ...prev, imageUrl: undefined }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessNote('');
    const result = validateMemoryDraft({
      title,
      caption,
      photographer,
      imageUrl,
      frameStyle,
    });

    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    const newMemory = createMemoryItem({
      title,
      caption,
      photographer,
      imageUrl,
      frameStyle,
    });
    onAddMemory(newMemory);
    setTitle('');
    setCaption('');
    setPhotographer('');
    setImageUrl('');
    setImagePreviewName('');
    setErrors({});
    setSuccessNote(`Pinned "${newMemory.title}" to Our Beloved Memories.`);
    setFilter('all');
  };

  return (
    <section id="memories" className="bg-[#FAF3E4] text-[#2A170D]">
      <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
        {/* Studio Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#3B2114]/15 pb-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-[#B24A28]">
              <span>04. Small Photo Studio &amp; Keepsake Shop</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{memories.length} Framed Prints</span>
            </div>
            <h2
              className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#3B2114] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Our Beloved Memories
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5C341E]">
              A cozy small-shop studio where Cu.Lex members and shop owners drop in cherished
              pottery workshop moments, choose a warm archival frame, and keep them on display.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onToggleDropOpen(!isDropOpen)}
            aria-expanded={isDropOpen}
            className="inline-flex items-center gap-2 self-start rounded-lg bg-[#3B2114] px-4 py-2.5 text-xs font-semibold text-[#FAF3E4] transition-colors hover:bg-[#5C341E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B24A28] whitespace-nowrap shrink-0 cursor-pointer md:self-auto"
          >
            {isDropOpen ? (
              <>
                <X className="h-4 w-4" aria-hidden="true" />
                <span>Close Drop-In Studio</span>
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Drop In a Memory Photo</span>
              </>
            )}
          </button>
        </div>

        {/* Interactive Small-Shop Studio Drop-In Desk */}
        {isDropOpen && (
          <div
            data-testid="memory-drop-studio"
            className="mt-8 rounded-2xl border border-[#B24A28]/30 bg-[#F3E8D2] p-6 shadow-sm"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#3B2114]/12 pb-4">
              <div>
                <h3 className="font-serif text-xl font-bold text-[#3B2114]">
                  Studio Counter — Drop In a Memory
                </h3>
                <p className="mt-0.5 text-xs text-[#5C341E]">
                  Upload a photo from your device or choose a workshop contact sheet to frame and
                  hang in Our Beloved Memories.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onToggleDropOpen(false)}
                aria-label="Close studio drop-in desk"
                className="rounded-lg p-1.5 text-[#5C341E] hover:bg-[#3B2114]/10 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Left Dropzone & Quick Studio Contact Sheet */}
              <div className="lg:col-span-5">
                <label
                  htmlFor="memory-photo-upload"
                  className="block text-xs font-semibold text-[#3B2114]"
                >
                  Memory Photograph
                </label>

                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    handleFileSelected(e.dataTransfer.files?.[0]);
                  }}
                  className={`mt-2 flex min-h-[200px] flex-col items-center justify-center rounded-xl border-2 border-dashed p-4 text-center transition-colors ${
                    isDragging
                      ? 'border-[#B24A28] bg-[#B24A28]/10'
                      : 'border-[#3B2114]/25 bg-[#FAF3E4]/80'
                  }`}
                >
                  {imageUrl ? (
                    <div className="w-full space-y-2">
                      <img
                        src={imageUrl}
                        alt="Selected memory preview"
                        className="mx-auto max-h-40 rounded-lg object-cover shadow-sm"
                      />
                      <div className="flex items-center justify-between gap-2 text-xs text-[#5C341E]">
                        <span className="truncate">{imagePreviewName || 'Studio photo ready'}</span>
                        <button
                          type="button"
                          onClick={() => {
                            setImageUrl('');
                            setImagePreviewName('');
                          }}
                          className="font-semibold text-[#B24A28] hover:underline cursor-pointer shrink-0"
                        >
                          Clear
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <Upload className="h-7 w-7 text-[#B24A28]" aria-hidden="true" />
                      <p className="mt-2 text-sm font-medium text-[#3B2114]">
                        Drag and drop a photo here
                      </p>
                      <p className="mt-1 text-xs text-[#5C341E]">
                        or browse your computer for a workshop snapshot
                      </p>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-[#3B2114]/25 bg-[#FAF3E4] px-3.5 py-1.5 text-xs font-semibold text-[#3B2114] hover:bg-[#E7D8BC] cursor-pointer"
                      >
                        <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Choose Photo File</span>
                      </button>
                    </>
                  )}
                  <input
                    ref={fileInputRef}
                    id="memory-photo-upload"
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(e) => handleFileSelected(e.target.files?.[0])}
                  />
                </div>

                {errors.imageUrl && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-[#B24A28]">
                    {errors.imageUrl}
                  </p>
                )}

                <div className="mt-3">
                  <p className="text-xs font-medium text-[#5C341E]">
                    Or pick from studio film reel:
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {QUICK_REELS.map((reel) => (
                      <button
                        key={reel.url}
                        type="button"
                        onClick={() => {
                          setImageUrl(reel.url);
                          setImagePreviewName(reel.label);
                          setErrors((prev) => ({ ...prev, imageUrl: undefined }));
                        }}
                        className="rounded-md border border-[#3B2114]/20 bg-[#FAF3E4] px-2.5 py-1 text-xs text-[#3B2114] hover:border-[#B24A28] hover:text-[#B24A28] cursor-pointer"
                      >
                        {reel.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Details Form */}
              <div className="flex flex-col justify-between gap-4 lg:col-span-7">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="memory-title-input"
                      className="block text-xs font-semibold text-[#3B2114]"
                    >
                      Memory Title
                    </label>
                    <input
                      id="memory-title-input"
                      type="text"
                      value={title}
                      onChange={(e) => {
                        setTitle(e.target.value);
                        if (errors.title) setErrors((prev) => ({ ...prev, title: undefined }));
                      }}
                      placeholder="e.g., Molding Clay Bowls Together"
                      className="mt-1.5 w-full rounded-lg border border-[#3B2114]/20 bg-[#FAF3E4] px-3 py-2 text-sm text-[#2A170D] placeholder:text-[#5C341E]/50 focus:border-[#B24A28] focus:outline-none"
                    />
                    {errors.title && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#B24A28]">
                        {errors.title}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="memory-owner-input"
                      className="block text-xs font-semibold text-[#3B2114]"
                    >
                      Shop Owner / Member Name
                    </label>
                    <input
                      id="memory-owner-input"
                      type="text"
                      value={photographer}
                      onChange={(e) => {
                        setPhotographer(e.target.value);
                        if (errors.photographer) {
                          setErrors((prev) => ({ ...prev, photographer: undefined }));
                        }
                      }}
                      placeholder="e.g., Almeera or Kayla"
                      className="mt-1.5 w-full rounded-lg border border-[#3B2114]/20 bg-[#FAF3E4] px-3 py-2 text-sm text-[#2A170D] placeholder:text-[#5C341E]/50 focus:border-[#B24A28] focus:outline-none"
                    />
                    {errors.photographer && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#B24A28]">
                        {errors.photographer}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="memory-caption-input"
                    className="block text-xs font-semibold text-[#3B2114]"
                  >
                    Memory Note (Optional)
                  </label>
                  <textarea
                    id="memory-caption-input"
                    rows={2}
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    placeholder="Write a short note about this moment at Gerabah Nangsib..."
                    className="mt-1.5 w-full rounded-lg border border-[#3B2114]/20 bg-[#FAF3E4] px-3 py-2 text-sm text-[#2A170D] placeholder:text-[#5C341E]/50 focus:border-[#B24A28] focus:outline-none"
                  />
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#3B2114]">
                    Print Frame Style
                  </span>
                  <div className="mt-1.5 flex flex-wrap gap-2">
                    {(
                      [
                        { id: 'batik', label: 'Batik Heritage' },
                        { id: 'polaroid', label: 'Warm Polaroid' },
                        { id: 'archival', label: 'Archival Border' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setFrameStyle(opt.id)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                          frameStyle === opt.id
                            ? 'bg-[#3B2114] text-[#FAF3E4]'
                            : 'border border-[#3B2114]/20 bg-[#FAF3E4] text-[#5C341E] hover:bg-[#E7D8BC]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#3B2114]/12 pt-4">
                  {successNote ? (
                    <p className="text-xs font-medium text-[#14532D]">{successNote}</p>
                  ) : (
                    <span className="text-xs text-[#5C341E]">
                      Saved locally in your studio keepsake wall.
                    </span>
                  )}

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#B24A28] px-5 py-2.5 text-xs font-semibold text-[#FAF3E4] shadow-sm transition-colors hover:bg-[#933A1D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B2114] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pin Memory to Wall</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}

        {/* Filter Controls */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div
            className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#F3E8D2] p-1"
            role="group"
            aria-label="Filter memories"
          >
            {(
              [
                { id: 'all', label: `All Memories (${memories.length})` },
                { id: 'workshop', label: 'Workshop' },
                { id: 'candid', label: 'Candid Moments' },
                { id: 'studio-drop', label: `Studio Drops (${customCount})` },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#3B2114] text-[#FAF3E4] shadow-sm'
                      : 'text-[#5C341E] hover:text-[#2A170D]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-[#5C341E]">
            Click any photograph to open the full studio print viewer.
          </p>
        </div>

        {/* Memory Prints Grid */}
        {visibleMemories.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-[#3B2114]/25 bg-[#F3E8D2]/50 p-10 text-center">
            <p className="font-serif text-lg font-semibold text-[#3B2114]">
              No studio drops pinned in this shelf yet
            </p>
            <p className="mt-1 text-sm text-[#5C341E]">
              Open the Drop-In Studio above to pin your own memory photo to the wall.
            </p>
            <button
              type="button"
              onClick={() => onToggleDropOpen(true)}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#B24A28] px-4 py-2 text-xs font-semibold text-[#FAF3E4] hover:bg-[#933A1D] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Drop In a Memory</span>
            </button>
          </div>
        ) : (
          <div
            data-testid="memories-grid"
            className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {visibleMemories.map((item) => (
              <article
                key={item.id}
                className={`group flex flex-col justify-between rounded-2xl border transition-transform duration-200 hover:-translate-y-0.5 ${
                  FRAME_CLASSES[item.frameStyle]
                }`}
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(item)}
                    aria-label={`Inspect memory photo: ${item.title}`}
                    className="block w-full overflow-hidden rounded-xl bg-[#3B2114]/10 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B24A28] cursor-pointer"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>

                  <div className="mt-3 px-1">
                    <div className="flex items-center gap-2 text-[11px] font-medium text-[#5C341E]/85">
                      <span>{item.dateLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>By {item.photographer}</span>
                    </div>
                    <h3 className="mt-1 font-serif text-base font-bold text-[#3B2114]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#5C341E] line-clamp-2">
                      {item.caption}
                    </p>
                  </div>
                </div>

                {item.isCustomDrop && (
                  <div className="mt-3 flex justify-end border-t border-[#3B2114]/10 px-1 pt-2">
                    <button
                      type="button"
                      onClick={() => onDeleteCustomMemory(item.id)}
                      aria-label={`Remove '${item.title}'`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#B24A28] hover:underline cursor-pointer"
                    >
                      <Trash2 className="h-3 w-3" aria-hidden="true" />
                      <span>Remove</span>
                    </button>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { Play, Film, Filter } from "lucide-react";
import {
  SHOWREEL_FILMS,
  SHOWREEL_CATEGORIES,
  getYoutubePosterUrl,
} from "@/data/showreel";
import ShowreelModal from "@/components/ShowreelModal";
import { sound } from "@/utils/sound";

export default function CommercialShowreelArchive() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIndex, setModalIndex] = useState(0);
  const [fallbackPosters, setFallbackPosters] = useState<Record<string, boolean>>({});

  const filteredFilms =
    selectedCategory === "All"
      ? SHOWREEL_FILMS
      : SHOWREEL_FILMS.filter((film) => film.category === selectedCategory);

  const handleOpenFilm = (filmId: string) => {
    sound.playClick();
    const idx = SHOWREEL_FILMS.findIndex((f) => f.id === filmId);
    setModalIndex(idx >= 0 ? idx : 0);
    setModalOpen(true);
  };

  const handlePosterFallback = (youtubeId: string) => {
    setFallbackPosters((prev) => (prev[youtubeId] ? prev : { ...prev, [youtubeId]: true }));
  };

  return (
    <section
      id="commercial-films"
      className="relative w-full bg-[#080808] text-[#F5F2EB] py-20 md:py-28 px-5 sm:px-8 md:px-12 border-b border-white/[0.08]"
    >
      <div className="max-w-[1720px] mx-auto w-full space-y-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/[0.08] pb-6">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.22em] uppercase text-[#C8A96E]">
              <Film className="w-3.5 h-3.5" aria-hidden="true" />
              <span>COMMERCIAL FILMS &amp; TVC ARCHIVE</span>
            </div>
            <h2 className="font-playfair text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[#F5F2EB]">
              Featured <span className="italic text-[#C8A96E]">Showreel</span> &amp; Brand Films.
            </h2>
          </div>

          <p className="font-space text-sm text-[#F5F2EB]/65 max-w-md leading-relaxed">
            Widescreen 16:9 broadcast TVCs and digital brand films produced with Green Parrot Talkies.
          </p>
        </div>

        {/* Category Filters (CLS = 0) */}
        <div
          role="group"
          aria-label="Filter commercial films by category"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
        >
          <span className="font-mono text-[11px] text-[#F5F2EB]/60 uppercase tracking-widest mr-2 inline-flex items-center gap-1.5 shrink-0">
            <Filter className="w-3.5 h-3.5 text-[#C8A96E]" aria-hidden="true" />
            <span>CATEGORY:</span>
          </span>
          {SHOWREEL_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  sound.playClick();
                  setSelectedCategory(category);
                }}
                onMouseEnter={() => sound.playHover()}
                className={`shrink-0 px-4 py-2 border font-mono text-[11px] tracking-[0.14em] uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96E] ${
                  isSelected
                    ? "border-[#C8A96E] bg-[#C8A96E] text-[#080808] font-bold"
                    : "border-white/[0.08] bg-[#0A0A0A] text-[#F5F2EB]/75 hover:border-[#C8A96E]/60 hover:text-[#F5F2EB]"
                }`}
              >
                {category === "All" ? `All (${SHOWREEL_FILMS.length})` : category}
              </button>
            );
          })}
        </div>

        {/* 16:9 Film Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFilms.map((film) => {
            const posterSrc = fallbackPosters[film.youtubeId]
              ? getYoutubePosterUrl(film.youtubeId, "hqdefault")
              : getYoutubePosterUrl(film.youtubeId, "maxresdefault");

            return (
              <article
                key={film.id}
                className="group bg-[#0A0A0A] border border-white/[0.08] hover:border-[#C8A96E]/60 transition-colors duration-200 flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => handleOpenFilm(film.id)}
                  onMouseEnter={() => sound.playHover()}
                  aria-label={`Play ${film.title}`}
                  className="relative aspect-video w-full bg-black overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C8A96E]"
                >
                  <img
                    src={posterSrc}
                    alt={`${film.title} — ${film.client}`}
                    width={1280}
                    height={720}
                    loading="lazy"
                    onError={() => handlePosterFallback(film.youtubeId)}
                    onLoad={(e) => {
                      if (e.currentTarget.naturalWidth <= 120) {
                        handlePosterFallback(film.youtubeId);
                      }
                    }}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-transparent to-black/30"
                  />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 bg-[#080808]/85 border border-white/[0.08] font-mono text-[10px] tracking-[0.16em] uppercase text-[#C8A96E] tabular-nums">
                      {film.index} &bull; {film.runtime}
                    </span>
                    <span className="px-2.5 py-1 bg-[#080808]/85 border border-white/[0.08] font-mono text-[10px] tracking-[0.14em] uppercase text-[#F5F2EB]/80">
                      {film.aspectRatio}
                    </span>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full bg-[#080808]/85 border border-[#C8A96E]/70 flex items-center justify-center text-[#C8A96E] group-hover:bg-[#C8A96E] group-hover:text-[#080808] transition-colors duration-200">
                      <Play className="w-4 h-4 fill-current translate-x-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </button>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4 border-t border-white/[0.08]">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.16em] uppercase text-[#C8A96E]">
                      <span>{film.category}</span>
                      <span className="text-[#F5F2EB]/55">{film.format}</span>
                    </div>
                    <h3 className="font-playfair text-xl text-[#F5F2EB] font-medium leading-snug">
                      {film.title}
                    </h3>
                    <p className="font-space text-xs text-[#F5F2EB]/60">
                      {film.client}
                    </p>
                  </div>

                  <p className="font-mono text-[10px] text-[#F5F2EB]/50 border-t border-white/[0.06] pt-3">
                    {film.credits}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ShowreelModal
        isOpen={modalOpen}
        initialIndex={modalIndex}
        onClose={() => setModalOpen(false)}
      />
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Play, Maximize2, ArrowUpRight, Film } from "lucide-react";
import {
  SHOWREEL_FILMS,
  getYoutubeEmbedUrl,
  getYoutubePosterUrl,
  type ShowreelFilm,
} from "@/data/showreel";
import { sound } from "@/utils/sound";

interface ShowreelSectionProps {
  onExpandTheater?: (index: number) => void;
}

export default function ShowreelSection({ onExpandTheater }: ShowreelSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageMediaRef = useRef<HTMLDivElement>(null);
  const stageHitAreaRef = useRef<HTMLDivElement>(null);
  const cursorPillRef = useRef<HTMLDivElement>(null);
  const quickXRef = useRef<((value: number) => void) | null>(null);
  const quickYRef = useRef<((value: number) => void) | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlayingInline, setIsPlayingInline] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [fallbackPosters, setFallbackPosters] = useState<Record<string, boolean>>({});

  const activeFilm: ShowreelFilm = SHOWREEL_FILMS[activeIndex] || SHOWREEL_FILMS[0];
  const posterSrc = fallbackPosters[activeFilm.youtubeId]
    ? getYoutubePosterUrl(activeFilm.youtubeId, "hqdefault")
    : getYoutubePosterUrl(activeFilm.youtubeId, "maxresdefault");

  // Scroll-triggered reveal & magnetic cursor setup inside gsap.context()
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".showreel-reveal", {
        y: 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      if (cursorPillRef.current) {
        quickXRef.current = gsap.quickTo(cursorPillRef.current, "x", {
          duration: 0.28,
          ease: "power3.out",
        });
        quickYRef.current = gsap.quickTo(cursorPillRef.current, "y", {
          duration: 0.28,
          ease: "power3.out",
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Smooth crossfade + subtle scale settle on chapter switch
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !stageMediaRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        stageMediaRef.current,
        { opacity: 0.45, scale: 1.015 },
        { opacity: 1, scale: 1, duration: 0.45, ease: "power2.out", clearProps: "transform" }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [activeIndex]);

  const handleSelectChapter = (idx: number) => {
    sound.playClick();
    setActiveIndex(idx);
    setIsPlayingInline(false);
  };

  const handlePlayInline = () => {
    sound.playClick();
    setIsPlayingInline(true);
    setCursorVisible(false);
  };

  const handleExpandTheater = () => {
    sound.playClick();
    setIsPlayingInline(false);
    if (onExpandTheater) {
      onExpandTheater(activeIndex);
    }
  };

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isPlayingInline || !stageHitAreaRef.current || !quickXRef.current || !quickYRef.current) {
      return;
    }
    const rect = stageHitAreaRef.current.getBoundingClientRect();
    quickXRef.current(e.clientX - rect.left);
    quickYRef.current(e.clientY - rect.top);
  };

  const handlePosterFallback = (youtubeId: string) => {
    setFallbackPosters((prev) => (prev[youtubeId] ? prev : { ...prev, [youtubeId]: true }));
  };

  return (
    <section
      ref={sectionRef}
      id="showreel"
      className="relative w-full bg-[#0A0A0A] text-white py-20 md:py-28 px-4 sm:px-8 md:px-12 border-b border-white/[0.08] overflow-hidden"
    >
      {/* Texture stack — matches Hero exactly */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 subtle-grid opacity-20" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grain-overlay opacity-30" />

      {/* Primary Red Atmospheric Orb */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 w-[640px] h-[420px] bg-gradient-to-tr from-[#F20D18]/20 via-[#F20D18]/5 to-transparent rounded-full blur-[140px]"
      />

      <div className="max-w-[1720px] mx-auto w-full relative z-10 space-y-10 md:space-y-12">

        {/* ── Editorial Section Header ── */}
        <div className="showreel-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/[0.08] pb-7">
          <div className="space-y-3">
            {/* Eyebrow — font-mono, matches Hero eyebrow pattern */}
            <div className="flex items-center gap-3 mb-1">
              <div className="h-[2px] w-11 bg-[#F20D18]" aria-hidden="true" />
              <span className="font-mono text-xs md:text-sm font-bold tracking-[0.25em] text-[#F20D18] uppercase">
                STUDIO SHOWREEL DECK
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.22em] uppercase">
              <span className="inline-flex items-center gap-2 text-white/60">
                <Film className="w-3.5 h-3.5" aria-hidden="true" />
                <span>5 COMMERCIAL FILMS</span>
              </span>
              <span className="text-white/25" aria-hidden="true">•</span>
              <span className="text-white/60">16:9 WIDESCREEN</span>
              <span className="text-white/25" aria-hidden="true">•</span>
              <span className="text-white/60">GREEN PARROT TALKIES</span>
            </div>

            <h2 className="font-anton text-3xl sm:text-5xl md:text-6xl tracking-tight text-white leading-[0.9] uppercase">
              Commercial Cinema<br />
              <span className="text-[#F20D18]">&amp; Brand Films.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <p className="font-space text-sm text-white/65 max-w-md leading-relaxed">
              Broadcast TVCs and digital brand films crafted with Green Parrot Talkies for national and regional category leaders.
            </p>
            <Link
              href="/work#commercial-films"
              onClick={() => sound.playClick()}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/[0.08] bg-[#0A0A0A] hover:border-[#F20D18]/60 text-white font-mono text-[11px] tracking-[0.16em] uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F20D18]"
            >
              <span>FULL FILM ARCHIVE</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#F20D18]" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* ── Asymmetric 12-Col Cinema Monitor & Playlist ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">

          {/* Left (8 Cols): Active 16:9 Cinema Stage */}
          <div className="showreel-reveal lg:col-span-8 flex flex-col">
            <div className="relative bg-[#0A0A0A] border border-white/[0.08] overflow-hidden">

              {/* Monitor 16:9 frame */}
              <div
                ref={stageMediaRef}
                className="relative aspect-video w-full bg-black overflow-hidden"
              >
                {isPlayingInline ? (
                  <iframe
                    key={activeFilm.youtubeId}
                    src={getYoutubeEmbedUrl(activeFilm.youtubeId)}
                    title={activeFilm.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                ) : (
                  <div
                    ref={stageHitAreaRef}
                    onMouseMove={handleStageMouseMove}
                    onMouseEnter={() => setCursorVisible(true)}
                    onMouseLeave={() => setCursorVisible(false)}
                    className="relative w-full h-full group"
                  >
                    <img
                      src={posterSrc}
                      alt={`${activeFilm.title} — ${activeFilm.client}`}
                      width={1280}
                      height={720}
                      loading="lazy"
                      onError={() => handlePosterFallback(activeFilm.youtubeId)}
                      onLoad={(e) => {
                        if (e.currentTarget.naturalWidth <= 120) {
                          handlePosterFallback(activeFilm.youtubeId);
                        }
                      }}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02] motion-reduce:group-hover:scale-100"
                    />

                    {/* Film grain + scrim */}
                    <div aria-hidden="true" className="absolute inset-0 grain-overlay opacity-25 pointer-events-none" />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/20 to-black/40 pointer-events-none"
                    />

                    {/* ── Viewfinder corner brackets ── */}
                    {/* Top-left */}
                    <span aria-hidden="true" className="pointer-events-none absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-[#F20D18]" />
                    {/* Top-right */}
                    <span aria-hidden="true" className="pointer-events-none absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-[#F20D18]" />
                    {/* Bottom-left */}
                    <span aria-hidden="true" className="pointer-events-none absolute bottom-14 left-3 w-5 h-5 border-b-2 border-l-2 border-[#F20D18]" />
                    {/* Bottom-right */}
                    <span aria-hidden="true" className="pointer-events-none absolute bottom-14 right-3 w-5 h-5 border-b-2 border-r-2 border-[#F20D18]" />

                    {/* Top HUD row */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-3 pointer-events-none">
                      {/* REC badge — matches Hero exactly */}
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-black/80 border border-white/20 text-[#F20D18] font-mono font-bold text-[10px] tracking-[0.18em] uppercase">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F20D18] animate-ping" aria-hidden="true" />
                        REC [●]
                      </span>
                      {/* TC + aspect ratio badge */}
                      <span className="px-2.5 py-1 bg-black/80 border border-white/[0.08] font-mono text-[10px] tabular-nums tracking-[0.18em] uppercase text-white">
                        TC {activeFilm.runtime}:00 &bull; {activeFilm.aspectRatio}
                      </span>
                    </div>

                    {/* Channel indicator bottom-left */}
                    <div className="absolute bottom-4 left-4 pointer-events-none">
                      <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-black/85 backdrop-blur-md border border-white/[0.08] font-mono text-[10px] tracking-[0.18em] uppercase text-white">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F20D18]" aria-hidden="true" />
                        {activeFilm.category}
                      </span>
                    </div>

                    {/* Accessible center play button */}
                    <button
                      type="button"
                      onClick={handlePlayInline}
                      onMouseEnter={() => sound.playHover()}
                      aria-label={`Play ${activeFilm.title}`}
                      className="absolute inset-0 w-full h-full flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F20D18] cursor-pointer"
                    >
                      {/* Mobile/tablet: labelled pill */}
                      <span className="lg:opacity-0 lg:group-hover:opacity-0 inline-flex items-center gap-2.5 px-5 py-3 bg-[#0A0A0A]/90 border border-[#F20D18]/60 text-white font-mono text-xs tracking-[0.2em] uppercase transition-opacity">
                        <Play className="w-4 h-4 fill-[#F20D18] text-[#F20D18]" aria-hidden="true" />
                        <span>PLAY FILM</span>
                      </span>
                      {/* Desktop: circular ring, hides when magnetic cursor pill is visible */}
                      <span
                        aria-hidden="true"
                        className={`hidden lg:flex items-center justify-center w-16 h-16 rounded-full border border-[#F20D18]/70 bg-[#0A0A0A]/75 backdrop-blur-sm text-white transition-opacity duration-200 ${
                          cursorVisible ? "opacity-0" : "opacity-100"
                        }`}
                      >
                        <Play className="w-5 h-5 fill-[#F20D18] text-[#F20D18] translate-x-0.5" />
                      </span>
                    </button>

                    {/* Magnetic floating PLAY REEL pill (desktop pointer) */}
                    <div
                      ref={cursorPillRef}
                      aria-hidden="true"
                      className={`hidden lg:flex pointer-events-none absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 items-center gap-2 px-4 py-2 rounded-full bg-[#F20D18] text-white font-mono text-[10px] font-bold tracking-[0.2em] uppercase shadow-[0_10px_30px_rgba(0,0,0,0.6)] transition-opacity duration-200 ${
                        cursorVisible ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      <Play className="w-3 h-3 fill-white" />
                      <span>PLAY REEL</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Stage metadata & Expand Theater bar */}
              <div className="p-4 sm:p-5 bg-[#0A0A0A] border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] tracking-[0.18em] uppercase text-[#F20D18]">
                    <span className="tabular-nums">REEL {activeFilm.index}</span>
                    <span className="text-white/25" aria-hidden="true">&bull;</span>
                    <span className="text-white/70">{activeFilm.format}</span>
                    <span className="text-white/25" aria-hidden="true">&bull;</span>
                    <span className="text-white/70 tabular-nums">{activeFilm.runtime}</span>
                  </div>
                  <h3 className="font-anton text-xl sm:text-2xl text-white tracking-tight truncate uppercase">
                    {activeFilm.title}
                  </h3>
                  <p className="font-space text-xs text-white/60 truncate">
                    {activeFilm.credits}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  {!isPlayingInline && (
                    <button
                      type="button"
                      onClick={handlePlayInline}
                      onMouseEnter={() => sound.playHover()}
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#F20D18] text-white hover:bg-white hover:text-black font-mono text-[10px] font-bold tracking-[0.16em] uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white shadow-[0_0_20px_rgba(242,13,24,0.4)]"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                      <span>PLAY FILM</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleExpandTheater}
                    onMouseEnter={() => sound.playHover()}
                    className="inline-flex items-center gap-2 px-3.5 py-2.5 border border-white/[0.12] bg-[#0A0A0A] text-white/85 hover:text-white hover:border-[#F20D18]/60 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F20D18]"
                  >
                    <Maximize2 className="w-3.5 h-3.5 text-[#F20D18]" aria-hidden="true" />
                    <span>EXPAND THEATER</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile/Tablet Horizontal-Scroll Chapter Pills (<lg) */}
            <div
              role="tablist"
              aria-label="Showreel chapters"
              className="lg:hidden mt-4 flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1"
            >
              {SHOWREEL_FILMS.map((film, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={film.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectChapter(idx)}
                    className={`shrink-0 flex items-center gap-2.5 px-3.5 py-2.5 border text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F20D18] ${
                      isSelected
                        ? "border-[#F20D18] bg-[#F20D18]/10 text-white"
                        : "border-white/[0.08] bg-[#0A0A0A] text-white/65 hover:text-white"
                    }`}
                  >
                    <span className="font-mono text-[10px] text-[#F20D18] tabular-nums font-bold">
                      {film.index}
                    </span>
                    <span className="font-space text-xs font-medium whitespace-nowrap">
                      {film.clientShort}
                    </span>
                    <span className="font-mono text-[10px] text-white/50 tabular-nums">
                      {film.runtime}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right (4 Cols): Desktop Interactive Editorial Tracklist (01-05) */}
          <div className="showreel-reveal hidden lg:flex lg:col-span-4 flex-col bg-[#0A0A0A] border border-white/[0.08]">
            {/* Tracklist header */}
            <div className="px-5 py-4 border-b border-white/[0.08] flex items-center justify-between font-mono text-[10px] tracking-[0.2em] uppercase">
              <span className="text-[#F20D18]">SHOWREEL SEQUENCE</span>
              <span className="text-white/50 tabular-nums">01 &mdash; 05</span>
            </div>

            <div className="flex-1 flex flex-col divide-y divide-white/[0.08]" role="tablist" aria-label="Showreel playlist">
              {SHOWREEL_FILMS.map((film, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={film.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectChapter(idx)}
                    onMouseEnter={() => sound.playHover()}
                    className={`relative flex-1 text-left px-5 py-4 transition-colors duration-200 flex items-start gap-4 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F20D18] ${
                      isSelected
                        ? "bg-[#F20D18]/10"
                        : "bg-transparent hover:bg-white/[0.02]"
                    }`}
                  >
                    {/* Active red indicator bar */}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-0 bottom-0 w-[3px] transition-opacity duration-200 bg-[#F20D18] ${
                        isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-40"
                      }`}
                    />

                    <span
                      className={`font-mono text-xs tabular-nums pt-0.5 transition-colors ${
                        isSelected ? "text-[#F20D18] font-bold" : "text-white/40 group-hover:text-[#F20D18]"
                      }`}
                    >
                      {film.index}
                    </span>

                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#F20D18] truncate">
                          {film.category}
                        </span>
                        <span className="font-mono text-[10px] tabular-nums text-white/55 shrink-0">
                          {film.runtime}
                        </span>
                      </div>

                      <h4
                        className={`font-mono text-sm leading-snug transition-colors line-clamp-2 tracking-tight ${
                          isSelected ? "text-white" : "text-white/75 group-hover:text-white"
                        }`}
                      >
                        {film.title}
                      </h4>

                      <p className="font-space text-[11px] text-white/50 truncate">
                        {film.clientShort}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

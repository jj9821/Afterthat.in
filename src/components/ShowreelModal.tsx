"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ArrowUpRight, Film } from "lucide-react";
import { SHOWREEL_FILMS, getYoutubeEmbedUrl, type ShowreelFilm } from "@/data/showreel";
import { useScrollLock } from "@/utils/scrollLock";
import { sound } from "@/utils/sound";

interface ShowreelModalProps {
  isOpen: boolean;
  initialIndex?: number;
  films?: ShowreelFilm[];
  onClose: () => void;
}

export default function ShowreelModal({
  isOpen,
  initialIndex = 0,
  films = SHOWREEL_FILMS,
  onClose,
}: ShowreelModalProps) {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useScrollLock(isOpen);

  const prevIsOpenRef = useRef(false);
  useEffect(() => {
    if (isOpen && !prevIsOpenRef.current) {
      // Reset to the requested index only when transitioning from closed→open
      setActiveIndex(initialIndex);
    }
    prevIsOpenRef.current = isOpen;
  });

  useEffect(() => {
    if (!isOpen) return;

    const rafId = requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        sound.playClick();
        onClose();
      } else if (e.key === "ArrowRight") {
        sound.playClick();
        setActiveIndex((prev) => (prev + 1) % films.length);
      } else if (e.key === "ArrowLeft") {
        sound.playClick();
        setActiveIndex((prev) => (prev - 1 + films.length) % films.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, films.length, onClose]);

  const activeFilm = films[activeIndex] || films[0];
  if (!activeFilm) return null;

  const handlePrev = () => {
    sound.playClick();
    setActiveIndex((prev) => (prev - 1 + films.length) % films.length);
  };

  const handleNext = () => {
    sound.playClick();
    setActiveIndex((prev) => (prev + 1) % films.length);
  };

  const handleStartProject = () => {
    sound.playClick();
    onClose();
    const contactEl = document.querySelector("#contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    } else {
      router.push("/#contact");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Studio Showreel Theater — ${activeFilm.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.01 : 0.25 }}
          className="modal-backdrop fixed inset-0 z-[99999] bg-[#050505]/98 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-6 md:p-10 overscroll-contain overflow-y-auto"
          data-lenis-prevent="true"
          onWheel={(e) => e.stopPropagation()}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              sound.playClick();
              onClose();
            }
          }}
        >
          {/* Top Theater Bar */}
          <div className="max-w-6xl w-full mx-auto flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <span className="inline-flex items-center gap-2 px-3 py-1 border border-[#F20D18]/40 bg-[#F20D18]/10 text-[#F20D18] font-mono text-[10px] tracking-[0.2em] uppercase shrink-0">
                <Film className="w-3.5 h-3.5" aria-hidden="true" />
                <span>STUDIO SHOWREEL</span>
              </span>
              <span className="font-mono text-[11px] text-white/60 tabular-nums tracking-[0.18em] uppercase truncate">
                REEL {activeFilm.index} / 0{films.length} &bull; {activeFilm.runtime}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                onMouseEnter={() => sound.playHover()}
                aria-label="Previous reel"
                className="inline-flex items-center gap-1.5 px-3 py-2 border border-white/[0.08] bg-[#0A0A0A] text-white/80 hover:text-white hover:border-[#F20D18]/60 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F20D18]"
              >
                <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">PREV</span>
              </button>
              <button
                type="button"
                onClick={handleNext}
                onMouseEnter={() => sound.playHover()}
                aria-label="Next reel"
                className="inline-flex items-center gap-1.5 px-3 py-2 border border-white/[0.08] bg-[#0A0A0A] text-white/80 hover:text-white hover:border-[#F20D18]/60 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F20D18]"
              >
                <span className="hidden sm:inline">NEXT</span>
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => {
                  sound.playClick();
                  onClose();
                }}
                onMouseEnter={() => sound.playHover()}
                aria-label="Close showreel theater"
                className="ml-1 p-2 border border-white/[0.12] bg-[#0A0A0A] text-white hover:bg-[#F20D18] hover:text-white hover:border-[#F20D18] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F20D18]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* 16:9 Cinema Frame */}
          <div className="my-auto py-6 w-full max-w-6xl mx-auto shrink-0">
            <div className="relative w-full aspect-video bg-black border border-white/[0.08] shadow-[0_30px_80px_rgba(0,0,0,0.9)] overflow-hidden">
              <iframe
                key={activeFilm.youtubeId}
                src={getYoutubeEmbedUrl(activeFilm.youtubeId)}
                title={activeFilm.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>

            {/* Quick Chapter Switcher Pills */}
            <div className="mt-4 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {films.map((film, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={film.id}
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      setActiveIndex(idx);
                    }}
                    className={`shrink-0 px-3 py-1.5 border font-mono text-[10px] tracking-[0.15em] uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F20D18] ${
                      isActive
                        ? "border-[#F20D18] bg-[#F20D18]/15 text-white"
                        : "border-white/[0.08] bg-[#0A0A0A] text-white/60 hover:text-white hover:border-white/25"
                    }`}
                  >
                    <span className="text-[#F20D18] mr-1.5 tabular-nums">{film.index}</span>
                    <span>{film.clientShort}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom Film Metadata & Project CTA */}
          <div className="max-w-6xl w-full mx-auto border-t border-white/[0.08] pt-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] tracking-[0.18em] uppercase text-[#F20D18]">
                <span>{activeFilm.category}</span>
                <span className="text-white/25" aria-hidden="true">&bull;</span>
                <span className="text-white/70">{activeFilm.format}</span>
                <span className="text-white/25" aria-hidden="true">&bull;</span>
                <span className="text-white/70 tabular-nums">{activeFilm.runtime}</span>
              </div>
              <h3 className="font-anton text-xl sm:text-2xl text-white tracking-tight truncate uppercase">
                {activeFilm.title}
              </h3>
              <p className="font-space text-xs text-white/60">
                {activeFilm.credits}
              </p>
            </div>

            <button
              type="button"
              onClick={handleStartProject}
              onMouseEnter={() => sound.playHover()}
              className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#F20D18] text-white hover:bg-white hover:text-black font-mono text-[11px] font-bold tracking-[0.16em] uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white shadow-[0_0_20px_rgba(242,13,24,0.4)]"
            >
              <span>START A PROJECT</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

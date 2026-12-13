import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useState, useEffect, useCallback, useRef } from "react";

interface Project {
  id: number;
  title: string;
  category: string;
  year: string;
  image: string;
  fullImage?: string;
  liveUrl?: string;
}

const projects: Project[] = [
  { id: 1, title: "AGESSENTIALS", category: "Premium Label & Packaging Design", year: "2025", image: "/manus-storage/project1_agsentials.png" },
  { id: 5, title: "AGESSENTIALS STORE", category: "Product Landing Page", year: "2025", image: "/manus-storage/agessentials_store_fullpage.webp", fullImage: "/manus-storage/agessentials_store_fullpage.webp", liveUrl: "https://agessentials.store/" },
  { id: 2, title: "Legenda Real Estate", category: "Website Design", year: "2024", image: "/manus-storage/legend_thumb.png", fullImage: "/manus-storage/legend_full.png" },
  { id: 3, title: "Poster Design Collection", category: "Advertising Posters", year: "2025", image: "/manus-storage/posters_collection.png" },
  { id: 4, title: "ARCHIVE Fashion App", category: "UI/UX Design", year: "2026", image: "/manus-storage/archive_app_mockup.png" },
];

export default function WorkPanel() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const closeButton = useRef<HTMLButtonElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const isLightboxOpen = lightboxIndex !== null;

  useEffect(() => {
    if (!isLightboxOpen) {
      if (previouslyFocused.current?.isConnected) previouslyFocused.current.focus();
      previouslyFocused.current = null;
      return;
    }

    previouslyFocused.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();

    return () => {
      document.body.style.overflow = "";
    };
  }, [isLightboxOpen]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setLightboxIndex((index) => index === null ? null : Math.min(index + 1, projects.length - 1));
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setLightboxIndex((index) => index === null ? null : Math.max(index - 1, 0));
      } else if (event.key === "Tab") {
        const dialog = document.querySelector<HTMLElement>("[data-lightbox-dialog]");
        const focusable = dialog?.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], [tabindex="0"]');
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, closeLightbox]);

  return (
    <div>
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: [0.23, 1, 0.32, 1] }}
        className="mb-10 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <span className="mb-5 block text-[11px] font-medium uppercase tracking-[0.2em] text-[#4F7CFF]">02 / Portfolio</span>
          <h2 className="text-4xl font-semibold tracking-[-0.055em] text-[#F2F0EC] [text-wrap:balance] sm:text-5xl lg:text-6xl">Selected Work</h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#AAA8A2] sm:text-base">
          A curated selection of projects that showcase the breadth and depth of my design practice.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 sm:gap-x-7 sm:gap-y-12 lg:gap-x-9">
        {projects.map((project, index) => (
          <motion.button
            key={project.id}
            type="button"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: shouldReduceMotion ? 0 : index * 0.055, duration: shouldReduceMotion ? 0 : 0.45, ease: [0.23, 1, 0.32, 1] }}
            onClick={() => setLightboxIndex(index)}
            aria-label={`View ${project.title}, ${project.category}, ${project.year}`}
            className="project-card group block min-w-0 cursor-pointer rounded-sm text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4F7CFF]"
          >
            <span className={`relative block overflow-hidden rounded-sm border border-white/[0.1] bg-[#111211] ${project.id === 3 ? "aspect-[3/2]" : "aspect-[4/3]"}`}>
              <img
                src={project.image}
                alt=""
                loading={index > 1 ? "lazy" : "eager"}
                className={`h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.035] ${project.id === 5 ? "object-top" : ""}`}
              />
              <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center bg-[#08090a]/55 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="inline-flex min-h-11 items-center gap-2 border border-white/40 bg-[#08090a]/55 px-4 text-[10px] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                  View project
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
              </span>
              <span className="absolute left-3 top-3 rounded-sm border border-white/20 bg-[#08090a]/70 px-2.5 py-1.5 text-[9px] font-medium uppercase tracking-[0.15em] text-[#F2F0EC] backdrop-blur-sm">{project.year}</span>
            </span>
            <span className="mt-4 flex items-start justify-between gap-3">
              <span className="min-w-0">
                <span className="block text-base font-medium text-[#F2F0EC] transition-colors duration-200 group-hover:text-white sm:text-lg">{project.title}</span>
                <span className="mt-1.5 block text-xs leading-relaxed text-[#AAA8A2] sm:text-sm">{project.category}</span>
              </span>
              <svg className="mt-1 shrink-0 text-[#92918C] transition-transform duration-200 group-hover:translate-x-1 group-focus-visible:translate-x-1" width="17" height="17" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence initial={false}>
        {lightboxIndex !== null && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#08090a]/[0.97] p-4 backdrop-blur-md sm:p-8"
            onClick={closeLightbox}
          >
            <div
              data-lightbox-dialog
              role="dialog"
              aria-modal="true"
              aria-labelledby="lightbox-title"
              className="relative flex max-h-[92svh] w-full max-w-6xl flex-col items-center"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                ref={closeButton}
                type="button"
                onClick={closeLightbox}
                aria-label="Close project preview"
                className="absolute -right-1 -top-12 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#111211] text-[#C4C2BC] transition-colors duration-200 hover:border-white/40 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F7CFF] sm:right-0 sm:top-0"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12" /></svg>
              </button>

              {lightboxIndex > 0 && (
                <button
                  type="button"
                  onClick={() => setLightboxIndex((index) => index === null ? null : Math.max(index - 1, 0))}
                  aria-label="Previous project"
                  className="absolute left-0 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#111211]/90 text-[#C4C2BC] transition-colors duration-200 hover:border-white/50 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#4F7CFF] sm:-left-14 sm:h-12 sm:w-12"
                >
                  <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M10 12L6 8l4-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
              )}
              {lightboxIndex < projects.length - 1 && (
                <button
                  type="button"
                  onClick={() => setLightboxIndex((index) => index === null ? null : Math.min(index + 1, projects.length - 1))}
                  aria-label="Next project"
                  className="absolute right-0 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#111211]/90 text-[#C4C2BC] transition-colors duration-200 hover:border-white/50 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#4F7CFF] sm:-right-14 sm:h-12 sm:w-12"
                >
                  <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
              )}

              <motion.div
                key={projects[lightboxIndex].id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.17 }}
                className="flex max-h-full w-full flex-col overflow-hidden rounded-sm border border-white/10 bg-[#0e0f0f]"
              >
                <div className="custom-scrollbar min-h-0 overflow-y-auto">
                  <img
                    src={projects[lightboxIndex].fullImage || projects[lightboxIndex].image}
                    alt={projects[lightboxIndex].title}
                    className="mx-auto block h-auto max-h-[72svh] w-full object-contain"
                  />
                </div>
                <div className="flex flex-col gap-3 border-t border-white/10 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                  <div className="min-w-0">
                    <h3 id="lightbox-title" className="truncate text-base font-medium text-[#F2F0EC] sm:text-lg">{projects[lightboxIndex].title}</h3>
                    <p className="mt-1 text-xs text-[#AAA8A2]">{projects[lightboxIndex].category}</p>
                  </div>
                  <div className="flex items-center justify-between gap-5 sm:justify-end">
                    <span className="text-[10px] tracking-[0.12em] text-[#AAA8A2]">{projects[lightboxIndex].year}</span>
                    {projects[lightboxIndex].liveUrl && (
                      <a
                        href={projects[lightboxIndex].liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 text-xs font-medium text-[#A8B9FF] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F7CFF]"
                      >
                        Visit Live Website
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3H3v10h10v-3M8 8l5-5M9 3h4v4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>

              <div className="mt-4 flex items-center gap-2" aria-label="Choose project preview">
                {projects.map((project, index) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    aria-label={`Show ${project.title}`}
                    aria-current={index === lightboxIndex ? "true" : undefined}
                    className={`flex min-h-11 items-center justify-center px-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#4F7CFF] ${index === lightboxIndex ? "w-8" : "w-5"}`}
                  >
                    <span className={`block h-1.5 rounded-full transition-colors duration-150 ${index === lightboxIndex ? "w-7 bg-[#A8B9FF]" : "w-1.5 bg-white/30 hover:bg-white/60"}`} />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

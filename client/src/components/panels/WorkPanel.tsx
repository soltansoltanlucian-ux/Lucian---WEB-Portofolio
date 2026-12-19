import { motion, useReducedMotion } from "framer-motion";
import { useState, useEffect, useCallback, useRef } from "react";
import { createPortal } from "react-dom";

interface Project {
  id: number;
  title: string;
  category: string;
  year: string;
  image: string;
  fullImage?: string;
  liveUrl?: string;
  imageFit?: "top" | "center";
}

const projects: Project[] = [
  { id: 1, title: "AGESSENTIALS", category: "Premium Label & Packaging Design", year: "2025", image: "/manus-storage/portfolio_agessentials.webp" },
  { id: 5, title: "AGESSENTIALS STORE", category: "Product Landing Page", year: "2025", image: "/manus-storage/agessentials_store_fullpage.webp", fullImage: "/manus-storage/agessentials_store_fullpage.webp", liveUrl: "https://agessentials.store/" },
  { id: 2, title: "Legenda Real Estate", category: "Website Design", year: "2024", image: "/manus-storage/portfolio_legenda.webp", fullImage: "/manus-storage/portfolio_legenda_full.webp" },
  { id: 3, title: "Poster Design Collection", category: "Advertising Posters", year: "2025", image: "/manus-storage/portfolio_posters.webp" },
  { id: 4, title: "ARCHIVE Fashion App", category: "UI/UX Design", year: "2026", image: "/manus-storage/portfolio_archive.webp" },
  { id: 6, title: "Casa Dreaptă", category: "Website Design for Construction", year: "2026", image: "/manus-storage/casa_dreapta_preview.webp", fullImage: "/manus-storage/casa_dreapta_fullpage.webp", liveUrl: "https://casadreapta.netlify.app/" },
];

const desktopSpans = ["md:col-span-12", "md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7", "md:col-span-12"];
const desktopRatios = ["aspect-[16/9]", "aspect-[16/10]", "aspect-[4/5]", "aspect-[4/3]", "aspect-[16/10]", "aspect-[16/9]"];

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
        initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.38, ease: [0.23, 1, 0.32, 1] }}
        className="mb-8 grid grid-cols-1 items-end gap-4 md:mb-10 md:grid-cols-12 md:gap-10"
      >
        <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-bold uppercase leading-none tracking-[-0.055em] text-[#F2F0EC] md:col-span-7 [text-wrap:balance]">Selected Work</h2>
        <p className="max-w-prose text-sm leading-[1.7] text-[#9B9994] md:col-span-5 sm:text-[15px]">
          Six selected projects across packaging, product landing pages, web design, advertising posters, and mobile UI/UX.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 items-start gap-x-6 gap-y-10 md:grid-cols-12 md:gap-x-7 md:gap-y-12">
        {projects.map((project, index) => (
          <motion.article
            key={project.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: shouldReduceMotion ? 0 : index * 0.045, duration: shouldReduceMotion ? 0 : 0.34, ease: [0.23, 1, 0.32, 1] }}
            className={`flex min-w-0 flex-col gap-3 ${desktopSpans[index]}`}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(index)}
              aria-label={`View ${project.title}, ${project.category}, ${project.year}`}
              className="project-card group relative block w-full overflow-hidden bg-[#141417] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2F0EC]"
            >
              <img
                src={project.image}
                alt={`${project.title} — ${project.category}`}
                loading={index === 0 ? "eager" : "lazy"}
                className={`block h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.025] ${desktopRatios[index]} ${project.imageFit === "top" || project.id === 5 ? "object-top" : ""}`}
              />
              <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center bg-[#0D0D0F]/45 opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/40 bg-[#0D0D0F]/60 px-5 text-xs font-semibold text-white backdrop-blur-sm">
                  Inspect
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
              </span>
            </button>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#26262A] pb-3">
              <div className="flex min-w-0 flex-col gap-1">
                <h3 className="font-display text-sm font-bold uppercase tracking-[-0.015em] text-[#F2F0EC] sm:text-base">{project.title}</h3>
                <p className="text-xs leading-relaxed text-[#9B9994] sm:text-[13px]">
                  {project.category}{index === 1 || index > 1 ? ` · ${project.year}` : ""}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(event) => event.stopPropagation()}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[#4F4E4A] px-3 text-[10px] font-semibold text-[#F2F0EC] transition-colors duration-150 hover:border-[#F2F0EC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2F0EC]"
                  >
                    View Live Site
                    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3H3v10h10v-3M8 8l5-5M9 3h4v4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="inline-flex min-h-10 items-center rounded-full border border-[#26262A] px-3 text-[10px] font-semibold text-[#C8C5BE] transition-colors duration-150 hover:border-[#4F4E4A] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2F0EC]"
                >
                  Inspect
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {lightboxIndex !== null && createPortal(
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.16 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0D0D0F]/[0.97] p-3 backdrop-blur-sm sm:p-8"
            onClick={closeLightbox}
          >
            <div
              data-lightbox-dialog
              role="dialog"
              aria-modal="true"
              aria-labelledby="lightbox-title"
              className="relative flex max-h-[calc(100dvh-4rem)] w-full max-w-6xl flex-col items-center sm:h-[calc(100svh-4rem)] sm:max-h-none"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                ref={closeButton}
                type="button"
                onClick={closeLightbox}
                aria-label="Close project preview"
                className="absolute right-2 top-2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#141417]/95 text-[#F2F0EC] shadow-lg transition-colors duration-150 hover:border-white/60 hover:bg-[#242429] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2F0EC]"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
              </button>

              {lightboxIndex > 0 && (
                <button type="button" onClick={() => setLightboxIndex((index) => index === null ? null : Math.max(index - 1, 0))} aria-label="Previous project" className="absolute left-0 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#141417]/90 text-[#C8C5BE] transition-colors duration-150 hover:border-white/50 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#F2F0EC] sm:-left-14">
                  <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m10 12-4-4 4-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
              )}
              {lightboxIndex < projects.length - 1 && (
                <button type="button" onClick={() => setLightboxIndex((index) => index === null ? null : Math.min(index + 1, projects.length - 1))} aria-label="Next project" className="absolute right-0 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#141417]/90 text-[#C8C5BE] transition-colors duration-150 hover:border-white/50 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#F2F0EC] sm:-right-14">
                  <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m6 4 4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
              )}

              <motion.div
                key={projects[lightboxIndex].id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.16 }}
                className="flex min-h-0 w-full flex-none flex-col overflow-hidden rounded-md border border-[#26262A] bg-[#141417] sm:flex-1"
              >
                <div className="custom-scrollbar max-h-[54svh] w-full flex-none overflow-x-hidden overflow-y-auto sm:min-h-0 sm:max-h-none sm:flex-1">
                  <img src={projects[lightboxIndex].fullImage || projects[lightboxIndex].image} alt={projects[lightboxIndex].title} className="mx-auto block h-auto w-full object-contain" />
                </div>
                <div className="flex flex-col gap-3 border-t border-[#26262A] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                  <div className="min-w-0">
                    <h3 id="lightbox-title" className="truncate font-display text-base font-bold uppercase text-[#F2F0EC] sm:text-lg">{projects[lightboxIndex].title}</h3>
                    <p className="mt-1 text-xs text-[#9B9994]">{projects[lightboxIndex].category}</p>
                  </div>
                  <div className="flex items-center justify-between gap-5 sm:justify-end">
                    <span className="text-[10px] tabular-nums text-[#9B9994]">{projects[lightboxIndex].year}</span>
                    {projects[lightboxIndex].liveUrl && (
                      <a href={projects[lightboxIndex].liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold text-[#F2F0EC] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2F0EC]">
                        Visit Live Website
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3H3v10h10v-3M8 8l5-5M9 3h4v4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>

              <div className="mt-3 flex items-center gap-2" aria-label="Choose project preview">
                {projects.map((project, index) => (
                  <button key={project.id} type="button" onClick={() => setLightboxIndex(index)} aria-label={`Show ${project.title}`} aria-current={index === lightboxIndex ? "true" : undefined} className={`flex min-h-11 items-center justify-center px-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#F2F0EC] ${index === lightboxIndex ? "w-8" : "w-5"}`}>
                    <span className={`block h-1.5 rounded-full transition-colors duration-150 ${index === lightboxIndex ? "w-7 bg-[#F2F0EC]" : "w-1.5 bg-white/30 hover:bg-white/60"}`} />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>, document.body)}
    </div>
  );
}

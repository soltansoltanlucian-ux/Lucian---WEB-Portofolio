import { useState, useCallback, useEffect } from "react";
import { useReducedMotion } from "framer-motion";
import type { ReactElement } from "react";
import Sidebar, { type SectionId } from "./Sidebar";
import HomePanel from "./panels/HomePanel";
import AboutPanel from "./panels/AboutPanel";
import WorkPanel from "./panels/WorkPanel";
import ServicesPanel from "./panels/ServicesPanel";
import ProcessPanel from "./panels/ProcessPanel";
import ContactPanel from "./panels/ContactPanel";

function BotanicalBackdrop() {
  const foliage = "/manus-storage/fern-leaves.webp";

  return (
    <>
      <svg className="absolute h-0 w-0" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id="foliage-upper-left" clipPathUnits="objectBoundingBox">
            <path d="M 0 0 L .62 0 C .98 .14 .55 .34 .96 .54 C 1 .72 .52 .88 0 1 Z" />
          </clipPath>
          <clipPath id="foliage-mid-right" clipPathUnits="objectBoundingBox">
            <path d="M 1 0 L .42 0 C .08 .16 .58 .38 .06 .6 C .02 .78 .46 .9 1 1 Z" />
          </clipPath>
          <clipPath id="foliage-lower-left" clipPathUnits="objectBoundingBox">
            <path d="M 0 0 C .44 .12 .9 .26 .62 .46 C .4 .64 .98 .78 .5 .92 C .24 .97 .08 .99 0 1 Z" />
          </clipPath>
        </defs>
      </svg>
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="foliage-form foliage-form-left absolute -left-48 top-20 h-[52rem] w-[min(82vw,56rem)]" style={{ clipPath: "url(#foliage-upper-left)" }}>
          <img src={foliage} alt="" className="h-full w-full object-cover object-center" />
        </div>
        <div className="foliage-form foliage-form-right absolute -right-44 top-[72rem] h-[50rem] w-[min(76vw,52rem)]" style={{ clipPath: "url(#foliage-mid-right)" }}>
          <img src={foliage} alt="" className="h-full w-full object-cover object-center" />
        </div>
        <div className="foliage-form foliage-form-lower absolute -left-44 top-[132rem] h-[48rem] w-[min(78vw,54rem)]" style={{ clipPath: "url(#foliage-lower-left)" }}>
          <img src={foliage} alt="" className="h-full w-full object-cover object-center" />
        </div>
      </div>
    </>
  );
}

export default function DashboardLayout() {
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);
  const shouldReduceMotion = useReducedMotion();

  const handleNavigate = useCallback((section: SectionId, service?: string) => {
    setActiveSection(section);
    if (service !== undefined) setSelectedService(service);
    const target = document.getElementById(section);
    if (!target) return;

    const headerHeight = document.querySelector<HTMLElement>("header")?.getBoundingClientRect().height ?? 0;
    const top = Math.max(0, window.scrollY + target.getBoundingClientRect().top - headerHeight - 8);
    window.scrollTo({
      top,
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  }, [shouldReduceMotion]);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-portfolio-section]"));
    const header = document.querySelector<HTMLElement>("header");
    if (!targets.length || !header) return;

    let frame = 0;
    const root = document.documentElement;
    const previousHeaderHeight = root.style.getPropertyValue("--header-height");
    const updateActiveSection = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const headerHeight = header.getBoundingClientRect().height;
        root.style.setProperty("--header-height", `${headerHeight}px`);
        // Keep a little room below the scroll landing offset so fractional
        // pixel rounding at the bottom of the page still activates the target.
        const activationLine = headerHeight + 24;
        let current = targets[0];
        for (const target of targets) {
          if (target.getBoundingClientRect().top <= activationLine) current = target;
          else break;
        }
        const id = current.getAttribute("data-portfolio-section") as SectionId | null;
        if (id) setActiveSection((active) => active === id ? active : id);
      });
    };

    const resizeObserver = new ResizeObserver(updateActiveSection);
    resizeObserver.observe(header);
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    updateActiveSection();

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
      resizeObserver.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
      if (previousHeaderHeight) root.style.setProperty("--header-height", previousHeaderHeight);
      else root.style.removeProperty("--header-height");
    };
  }, []);

  const panels: Record<SectionId, ReactElement> = {
    home: <HomePanel onNavigate={handleNavigate} />,
    about: <AboutPanel onNavigate={() => handleNavigate("contact")} />,
    work: <WorkPanel />,
    services: <ServicesPanel onNavigate={handleNavigate} />,
    process: <ProcessPanel />,
    contact: (
      <ContactPanel
        preselectedService={selectedService}
        onClearService={() => setSelectedService(undefined)}
      />
    ),
  };

  const orderedSections: { id: SectionId; content: ReactElement }[] = [
    { id: "home", content: panels.home },
    { id: "about", content: panels.about },
    { id: "work", content: panels.work },
    { id: "services", content: panels.services },
    { id: "process", content: panels.process },
    { id: "contact", content: panels.contact },
  ];

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#0D0D0F] text-[#F2F0EC]">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <BotanicalBackdrop />
      <div className="relative z-10">
        <Sidebar activeSection={activeSection} onNavigate={handleNavigate} />
        <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-7xl px-5 sm:px-8 xl:px-10">
          {orderedSections.map((section, index) => (
            <section
              key={section.id}
              id={section.id}
              data-portfolio-section={section.id}
              aria-label={section.id === "home" ? "Introduction" : undefined}
              className={`portfolio-section relative ${index === 0 ? "home-section py-8 sm:py-10 lg:py-12" : "border-t border-[#26262A] py-16 sm:py-20 lg:py-24"}`}
            >
              <div className="relative z-10 w-full">{section.content}</div>
            </section>
          ))}
          <footer className="flex flex-col gap-3 border-t border-[#26262A] py-6 text-xs text-[#9B9994] sm:flex-row sm:items-center sm:justify-between">
            <span>© {new Date().getFullYear()} Soltan Lucian</span>
            <button
              type="button"
              onClick={() => handleNavigate("home")}
              className="inline-flex min-h-11 w-fit items-center gap-2 text-left transition-colors duration-150 hover:text-[#F2F0EC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2F0EC]"
            >
              Back to top
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 13V3M4 7l4-4 4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </footer>
        </main>
      </div>
    </div>
  );
}

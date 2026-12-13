import { useState, useCallback, useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import type { ReactElement } from "react";
import Sidebar, { type SectionId } from "./Sidebar";
import HomePanel from "./panels/HomePanel";
import AboutPanel from "./panels/AboutPanel";
import WorkPanel from "./panels/WorkPanel";
import ServicesPanel from "./panels/ServicesPanel";
import ProcessPanel from "./panels/ProcessPanel";
import ContactPanel from "./panels/ContactPanel";

export default function DashboardLayout() {
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);
  const shouldReduceMotion = useReducedMotion();
  const navigationTarget = useRef<number | null>(null);
  const navigationSettleTimer = useRef<number | null>(null);

  const handleNavigate = useCallback((section: SectionId, service?: string) => {
    setActiveSection(section);
    if (service !== undefined) setSelectedService(service);
    const target = document.getElementById(section);
    if (!target) return;

    const headerHeight = document.querySelector<HTMLElement>("header")?.getBoundingClientRect().height ?? 0;
    const requestedTop = Math.max(0, window.scrollY + target.getBoundingClientRect().top - headerHeight - 8);
    const top = Math.min(requestedTop, Math.max(0, document.documentElement.scrollHeight - window.innerHeight));
    navigationTarget.current = top;
    setActiveSection(section);
    window.scrollTo({
      top,
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
    if (shouldReduceMotion || Math.abs(window.scrollY - top) < 2) navigationTarget.current = null;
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
        if (navigationTarget.current !== null) {
          const atRequestedTarget = Math.abs(window.scrollY - navigationTarget.current) < 3;
          const atPageEnd = window.scrollY + window.innerHeight >= root.scrollHeight - 2;
          if (atRequestedTarget || atPageEnd) navigationTarget.current = null;
          else return;
        }
        // Keep a little room below the scroll landing offset so fractional
        // pixel rounding at the bottom of the page still activates the target.
        const activationLine = headerHeight + 24;
        let current = targets[0];
        for (const target of targets) {
          if (target.getBoundingClientRect().top <= activationLine) current = target;
          else break;
        }
        if (window.scrollY + window.innerHeight >= root.scrollHeight - 2) current = targets[targets.length - 1];
        const id = current.getAttribute("data-portfolio-section") as SectionId | null;
        if (id) setActiveSection((active) => active === id ? active : id);
      });
    };

    const resizeObserver = new ResizeObserver(updateActiveSection);
    resizeObserver.observe(header);
    const handleScroll = () => {
      updateActiveSection();
      if (navigationTarget.current === null) return;
      if (navigationSettleTimer.current !== null) window.clearTimeout(navigationSettleTimer.current);
      navigationSettleTimer.current = window.setTimeout(() => {
        navigationTarget.current = null;
        navigationSettleTimer.current = null;
        updateActiveSection();
      }, 160);
    };
    const interruptNavigation = () => {
      if (navigationTarget.current === null) return;
      navigationTarget.current = null;
      if (navigationSettleTimer.current !== null) window.clearTimeout(navigationSettleTimer.current);
      navigationSettleTimer.current = null;
      updateActiveSection();
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) interruptNavigation();
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("wheel", interruptNavigation, { passive: true });
    window.addEventListener("touchstart", interruptNavigation, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", updateActiveSection);
    updateActiveSection();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("wheel", interruptNavigation);
      window.removeEventListener("touchstart", interruptNavigation);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", updateActiveSection);
      resizeObserver.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
      if (navigationSettleTimer.current !== null) window.clearTimeout(navigationSettleTimer.current);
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
